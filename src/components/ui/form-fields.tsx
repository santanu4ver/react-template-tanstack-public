import * as React from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface BaseFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

// 1. Reusable FormInput
interface FormInputProps<T extends FieldValues>
  extends
    BaseFieldProps<T>,
    Omit<React.ComponentProps<typeof Input>, 'name' | 'disabled'> {}

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  className,
  ...inputProps
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          {label && (
            <FieldLabel htmlFor={field.name}>
              {label}
              {required && <span className="ml-0.5 text-red-500">*</span>}
            </FieldLabel>
          )}
          <Input
            id={field.name}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
            {...inputProps}
            {...field}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

// 2. Reusable FormSelect
export interface SelectOption {
  label: string;
  value: string;
}

interface FormSelectProps<T extends FieldValues> extends BaseFieldProps<T> {
  placeholder?: string;
  options: SelectOption[];
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  placeholder = 'Select an option',
  options,
  className,
}: FormSelectProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          {label && (
            <FieldLabel htmlFor={field.name}>
              {label}
              {required && <span className="ml-0.5 text-red-500">*</span>}
            </FieldLabel>
          )}
          <Select
            name={field.name}
            items={options}
            value={field.value || null}
            onValueChange={(value) => field.onChange(value ?? '')}
            disabled={disabled}
          >
            <SelectTrigger
              id={field.name}
              aria-invalid={fieldState.invalid}
              className="w-full"
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

// 3. Reusable FormSubmitButton
interface FormSubmitButtonProps extends React.ComponentProps<typeof Button> {
  isLoading?: boolean;
  loadingText?: string;
}

export function FormSubmitButton({
  isLoading,
  loadingText = 'Saving...',
  children,
  disabled,
  ...props
}: FormSubmitButtonProps) {
  return (
    <Button type="submit" disabled={isLoading || disabled} {...props}>
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {isLoading ? loadingText : children}
    </Button>
  );
}

// 4. Reusable TextArea
interface FormTextareaProps<T extends FieldValues>
  extends
    BaseFieldProps<T>,
    Omit<React.ComponentProps<typeof Textarea>, 'name' | 'disabled'> {}

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  className,
  ...textareaProps
}: FormTextareaProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          {label && (
            <FieldLabel htmlFor={field.name}>
              {label}
              {required && <span className="ml-0.5 text-red-500">*</span>}
            </FieldLabel>
          )}
          <Textarea
            id={field.name}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
            {...textareaProps}
            {...field}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
