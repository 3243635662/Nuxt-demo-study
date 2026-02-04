<!-- 封装的一个表单输入框组件，以便更方便地创建各种表单 -->
<template>
  <div>
    <label :for="name" class="block mb-2 font-medium text-slate-700">{{
      text
    }}</label>

    <div class="relative">
      <Icon
        :name="icon"
        class="absolute left-4 top-1/2 w-5 h-5 -translate-y-1/2 text-slate-400"
      />
      <input
        v-model="value"
        :id="name"
        :type="inputType"
        :name="name"
        :placeholder="placeholder"
        v-bind="fieldProps"
        class="py-3 pr-12 pl-12 w-full text-base truncate rounded-lg border transition-all duration-200 border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 placeholder:text-slate-400"
        :class="{
          'border-red-500 focus:border-red-500 focus:ring-red-500/10':
            errorMessage,
        }"
      />
      <button
        v-if="showClear"
        type="button"
        @click="value = ''"
        class="absolute right-4 top-1/2 w-5 h-5 -translate-y-1/2 text-slate-400"
      >
        <Icon name="heroicons:x-circle" />
      </button>
      <button
        v-if="showToggle"
        type="button"
        @click="togglePassword"
        class="absolute right-4 top-1/2 w-5 h-5 -translate-y-1/2 text-slate-400"
      >
        <Icon :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'" />
      </button>
    </div>
    <!-- 错误提示 -->
    <p v-if="errorMessage" class="mt-2 text-sm text-red-500">
      {{ errorMessage }}
    </p>
  </div>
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
  text: "输入框",
  placeholder: "请输入内容",
  type: "text",
  icon: "material-symbols:input",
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

// 是否显示清除按钮（非密码类型）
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
const { value, errorMessage, handleChange, handleBlur } = useField(props.name, {
  validateOnValueUpdate: true,
});

// 组合 fieldProps 传递给 input
const fieldProps = computed(() => ({
  onBlur: handleBlur,
  onChange: handleChange,
}));
</script>
