<template>
  <UButton
    type="submit"
    :loading="isLoading"
    :disabled="isLoading || disabled"
    :color="color"
    :variant="variant"
    :size="size"
    :block="block"
    class="font-semibold"
  >
    <template #leading>
      <slot name="icon" />
    </template>
    {{ isLoading ? loadingText : text }}
  </UButton>
</template>

<script setup lang="ts">
import type { ButtonColor, ButtonVariant, ButtonSize } from "#ui/types";

interface Props {
  isLoading?: boolean;
  disabled?: boolean;
  text: string;
  loadingText?: string;
  color?: ButtonColor;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
}

withDefaults(defineProps<Props>(), {
  isLoading: false,
  disabled: false,
  loadingText: "处理中...",
  color: "primary",
  variant: "solid",
  size: "lg",
  block: true,
});
</script>
