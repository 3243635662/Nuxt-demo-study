// types/form.ts

import type { Component } from "vue";
import type {
  UInput,
  USelect,
  UTextarea,
  UToggle,
  UCheckbox,
  URadio,
} from "#components";
import type AvatarUpload from "@/components/General/AvatarUpload.vue";
import type ValidateInput from "@/components/General/ValidateInput.vue";

// 提取组件的 props 类型（排除 name，因为 name 由 FieldConfig 统一提供）
type UInputProps = Omit<InstanceType<typeof UInput>["$props"], "name">;
type USelectProps = Omit<InstanceType<typeof USelect>["$props"], "name">;
type UTextareaProps = Omit<InstanceType<typeof UTextarea>["$props"], "name">;
type UToggleProps = Omit<InstanceType<typeof UToggle>["$props"], "name">;
type UCheckboxProps = Omit<InstanceType<typeof UCheckbox>["$props"], "name">;
type URadioProps = Omit<InstanceType<typeof URadio>["$props"], "name">;
type ValidateInputProps = Omit<
  InstanceType<typeof ValidateInput>["$props"],
  "name"
>;
type AvatarUploadProps = Omit<
  InstanceType<typeof AvatarUpload>["$props"],
  "name"
>;
// 字段类型映射
export interface FieldTypeMap {
  // 自定义组件
  // 输入框
  ValidateInput: {
    component: typeof ValidateInput;
    props: ValidateInputProps;
  };
  // 头像上传
  AvatarUpload: {
    component: typeof AvatarUpload;
    props: AvatarUploadProps;
  };
  // Nuxt UI 组件
  UInput: {
    component: typeof UInput;
    props: UInputProps;
  };
  USelect: {
    component: typeof USelect;
    props: USelectProps;
  };
  UTextarea: {
    component: typeof UTextarea;
    props: UTextareaProps;
  };
  UToggle: {
    component: typeof UToggle;
    props: UToggleProps;
  };
  UCheckbox: {
    component: typeof UCheckbox;
    props: UCheckboxProps;
  };
  URadio: {
    component: typeof URadio;
    props: URadioProps;
  };

  // 支持直接传入组件引用
  Component: {
    component: Component;
    props: Record<string, any>;
  };
}

// 字段配置类型 - 支持字符串标识或组件对象
export type FieldConfig<T extends Record<string, any> = Record<string, any>> =
  | {
      // 字段名（对应表单数据的 key）
      name: keyof T;

      // 标签文本
      label: string;

      // 组件标识（字符串，用于已知组件类型）
      as: keyof FieldTypeMap;

      // 组件 props（根据 as 自动推断，name 由上层统一提供）
      props?: FieldTypeMap[keyof FieldTypeMap]["props"];

      // 是否显示（支持条件渲染）
      showWhen?: (values: Partial<T>) => boolean;

      // 自定义类名
      class?: string;

      // 容器包裹类名
      wrapperClass?: string;
    }
  | {
      // 字段名（对应表单数据的 key）
      name: keyof T;

      // 标签文本
      label: string;

      // 直接传入组件对象
      as: Component;

      // 组件 props
      props?: Record<string, any>;

      // 是否显示（支持条件渲染）
      showWhen?: (values: Partial<T>) => boolean;

      // 自定义类名
      class?: string;

      // 容器包裹类名
      wrapperClass?: string;
    };

// 表单配置类型
export interface FormConfig<
  T extends Record<string, any> = Record<string, any>,
> {
  fields: FieldConfig<T>[];
  initialValues?: Partial<T>;
}
