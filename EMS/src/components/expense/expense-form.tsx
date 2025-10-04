
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { extractReceiptData } from '@/ai/flows/extract-receipt-data';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const expenseFormSchema = z.object({
  amount: z.coerce.number().min(0.01, 'Amount must be greater than 0.'),
  currency: z.string().default('USD'),
  category: z.enum(['Travel', 'Food', 'Office', 'Other']),
  date: z.date({
    required_error: 'A date is required.',
  }),
  description: z.string().min(1, 'Description is required.'),
  receipt: z.any().optional(),
});

type ExpenseFormValues = z.infer<typeof expenseFormSchema>;

export function ExpenseForm() {
  const [isExtracting, setIsExtracting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      amount: undefined,
      currency: 'USD',
      description: '',
      category: undefined,
      date: new Date(),
    },
  });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);
    toast({
      title: 'Scanning Receipt...',
      description: 'Our AI is extracting data from your receipt. Please wait.',
    });

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const dataUri = reader.result as string;
      try {
        const extractedData = await extractReceiptData({ receiptDataUri: dataUri });
        
        const amount = parseFloat(extractedData.amount);
        if (!isNaN(amount)) {
            form.setValue('amount', amount);
        }
        
        form.setValue('description', extractedData.merchant);
        
        const parsedDate = new Date(extractedData.date);
        if (!isNaN(parsedDate.getTime())) {
            form.setValue('date', parsedDate);
        }
        
        const category = extractedData.category as 'Travel' | 'Food' | 'Office' | 'Other';
        if (['Travel', 'Food', 'Office', 'Other'].includes(category)) {
          form.setValue('category', category);
        }

        toast({
          title: 'Extraction Complete!',
          description: 'Please review the extracted information.',
          variant: 'default',
        });
      } catch (error) {
        console.error('OCR Error:', error);
        toast({
          title: 'Extraction Failed',
          description: 'Could not automatically extract data. Please fill manually.',
          variant: 'destructive',
        });
      } finally {
        setIsExtracting(false);
      }
    };
    reader.onerror = (error) => {
        console.error("FileReader error: ", error);
        setIsExtracting(false);
        toast({
          title: 'File Read Error',
          description: 'Could not read the uploaded file.',
          variant: 'destructive',
        });
    };
  };

  const onSubmit = (data: ExpenseFormValues) => {
    console.log(data);
    // In a real app, you'd handle form submission to your backend here.
    toast({
      title: 'Expense Submitted!',
      description: 'Your expense has been submitted for approval.',
    });
    router.push('/dashboard/history');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-2">
            <Label htmlFor="receipt">Receipt (Optional)</Label>
            <div className="relative">
                <Input id="receipt" type="file" onChange={handleFileChange} className="pr-36" accept="image/*,application/pdf" />
                <Button 
                    type="button" 
                    size="sm" 
                    className="absolute top-1/2 right-1.5 -translate-y-1/2"
                    disabled={isExtracting}
                    onClick={() => document.getElementById('receipt')?.click()}
                >
                    {isExtracting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Scan with AI
                </Button>
            </div>
            <p className="text-sm text-muted-foreground">Upload a receipt and let AI fill in the details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
                <FormItem className="md:col-span-2">
                <FormLabel>Amount</FormLabel>
                <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="currency"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Currency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a currency" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="JPY">JPY</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Lunch meeting with client" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Travel">Travel</SelectItem>
                    <SelectItem value="Food">Food</SelectItem>
                    <SelectItem value="Office">Office Supplies</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date of Expense</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(field.value, 'PPP')
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date('1900-01-01')
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end gap-4">
            <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit for Approval
            </Button>
        </div>
      </form>
    </Form>
  );
}
