import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '@radix-ui/react-icons';
import * as RadixSelect from '@radix-ui/react-select';
import type { ReactNode } from 'react';
import './select.css';

interface SelectOption<Value extends string> {
  value: Value;
  label: string;
  icon?: ReactNode;
  lang?: string;
}

interface SelectProps<Value extends string> {
  value: Value;
  onValueChange: (value: Value) => void;
  options: readonly SelectOption<Value>[];
  label: string;
  triggerContent?: ReactNode;
  className?: string;
}

export function Select<Value extends string>({
  value,
  onValueChange,
  options,
  label,
  triggerContent,
  className,
}: SelectProps<Value>) {
  function handleValueChange(nextValue: string) {
    const option = options.find((item) => item.value === nextValue);

    if (option) onValueChange(option.value);
  }

  return (
    <RadixSelect.Root value={value} onValueChange={handleValueChange}>
      <RadixSelect.Trigger className={`site-select-trigger ${className ?? ''}`} aria-label={label}>
        {triggerContent ?? (
          <>
            <RadixSelect.Value />
            <RadixSelect.Icon asChild>
              <ChevronDownIcon aria-hidden="true" />
            </RadixSelect.Icon>
          </>
        )}
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content className="site-select-content" position="popper" align="end" sideOffset={8}>
          <RadixSelect.ScrollUpButton className="site-select-scroll">
            <ChevronUpIcon aria-hidden="true" />
          </RadixSelect.ScrollUpButton>
          <RadixSelect.Viewport className="p-1">
            {options.map((option) => (
              <RadixSelect.Item key={option.value} value={option.value} textValue={option.label} className="site-select-option">
                {option.icon}
                <RadixSelect.ItemText>
                  <span lang={option.lang}>{option.label}</span>
                </RadixSelect.ItemText>
                <RadixSelect.ItemIndicator className="ml-auto">
                  <CheckIcon aria-hidden="true" />
                </RadixSelect.ItemIndicator>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
          <RadixSelect.ScrollDownButton className="site-select-scroll">
            <ChevronDownIcon aria-hidden="true" />
          </RadixSelect.ScrollDownButton>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
