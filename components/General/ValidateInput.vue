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
        :type="type"
        :name="name"
        :placeholder="placeholder"
        v-bind="fieldProps"
        class="py-3 pr-4 pl-12 w-full text-base rounded-lg border transition-all duration-200 border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 placeholder:text-slate-400"
        :class="{
          'border-red-500 focus:border-red-500 focus:ring-red-500/10':
            errorMessage,
        }"
      />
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

<style scoped lang="scss"></style>
