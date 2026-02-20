<!-- 封装的一个表单输入框组件，以便更方便地创建各种表单 -->
<template>
  <UFormGroup :label="text" :name="name" :error="errorMessage">
    <UInput
      v-model="value"
      :id="name"
      :type="inputType"
      :name="name"
      :placeholder="placeholder"
      :icon="icon"
      :ui="{
        icon: {
          trailing: {
            pointer: '',
          },
        },
      }"
      v-bind="fieldProps"
      class="w-full"
    >
      <template #trailing>
        <UButton
          v-show="showClear"
          color="gray"
          variant="link"
          :padded="false"
          icon="i-heroicons-x-circle"
          @click="value = ''"
        />
        <UButton
          v-show="showToggle"
          color="gray"
          variant="link"
          :padded="false"
          :icon="showPassword ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'"
          @click="togglePassword"
        />
      </template>
    </UInput>
  </UFormGroup>
</template>

<script setup lang="ts">
// 使用 vee-validate 库的 useField 函数进行单个表单字段的验证
import { useField } from "vee-validate";

interface ValidateInputProps {
  name: string;
  text?: string;
  placeholder?: string;
  icon?: string;
  type?: "text" | "password" | "email";
}

const props = withDefaults(defineProps<ValidateInputProps>(), {
  name: "input",
  text: "输入框",
  placeholder: "请输入内容",
  type: "text",
  icon: "i-material-symbols-input",
});

// 交互状态管理

// 是否显示密码明文
const showPassword = ref(false);

// 计算实际的 input type（密码类型时根据 showPassword 切换）
const inputType = computed(() => {
  if (props.type === "password") {
    return showPassword.value ? "text" : "password";
  }
  return props.type;
});

// 是否显示清除按钮（非密码类型且有值时）
const showClear = computed(() => {
  return props.type !== "password" && value.value;
});

// 是否显示眼睛按钮（密码类型）
const showToggle = computed(() => {
  return props.type === "password";
});

// 切换密码可见性
const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

// 使用 useField 连接父组件的 useForm
const { value, errorMessage, handleChange, handleBlur } = useField<string>(
  props.name,
  {
    validateOnValueUpdate: true,
  },
);

// 组合 fieldProps 传递给 input
const fieldProps = computed(() => ({
  onBlur: handleBlur,
  onChange: handleChange,
}));
</script>
