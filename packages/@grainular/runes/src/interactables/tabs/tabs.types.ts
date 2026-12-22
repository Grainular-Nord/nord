import type { ComponentProps, PropsWithChildren } from '@grainular/nord';

export type TabListProps = ComponentProps & PropsWithChildren<{ label: string }>;
export type TabProps<Value extends string> = ComponentProps & PropsWithChildren<{ value: Value; disabled?: boolean }>;
export type TabPanelProps<Value extends string> = ComponentProps & PropsWithChildren<{ value: Value }>;
