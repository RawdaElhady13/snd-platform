import type { OrderOption } from "~/interfaces/user/orders/orderOptions.interface";
import NumberField from "~/components/base/forms/NumberField.vue";
import Location from "~/components/base/forms/Location.vue";
import DateField from "~/components/base/forms/DateField.vue";
import PhoneField from "~/components/base/forms/PhoneField.vue";
import SelectField from "~/components/base/forms/SelectField.vue";
import TextField from "~/components/base/forms/TextField.vue";
import TimeField from "~/components/base/forms/TimeField.vue";
import ImageField from "~/components/base/forms/ImageField.vue";
import MultipleCheckBoxField from "~/components/base/forms/MultipleCheckBoxField.vue";
import FileField from "~/components/base/forms/FileField.vue";
import DateTimeField from "~/components/base/forms/DateTimeField.vue";
import type { Option } from "~/interfaces/user/orders/order.interface";

export const dynamicTextFieldComponent = (orderOption: OrderOption | Option) => {
  // location
  //time
  //file
  //date
  //image
  //multi_image
  // number
  // select
  // text
  // multicheckbox
  // datetime
  // multiselect

  if (orderOption.type === "location") return Location;
  if (orderOption.type === "number") return NumberField;
  if (orderOption.type === "select") return SelectField;
  if (orderOption.type === "text") return TextField;
  if (orderOption.type === "multicheckbox") return MultipleCheckBoxField;
  if (orderOption.type === "multiselect") return MultipleCheckBoxField;
  if (orderOption.type === "date") return DateField;
  if (orderOption.type === "date_from") return DateField;
  if (orderOption.type === "date_to") return DateField;
  if (orderOption.type === "datetime") return DateTimeField;
  if (orderOption.type === "time") return TimeField;
  if (orderOption.type === "number") return PhoneField;
  if (orderOption.type === "image") return ImageField;
  if (orderOption.type === "multi_image") return ImageField;
  if (orderOption.type === "file") return FileField;

  return NumberField;
};
export const goTo = (path: string) => {
  const localePath = useLocalePath();
  const router = useRouter();

  router.push(localePath(path));
};
export const replaceTo = (path: string) => {
  const localePath = useLocalePath();
  const router = useRouter();

  router.replace(localePath(path));
};
export const getParam = (paramName: string) => {
  const urlParam = new URLSearchParams(window.location.search).get(paramName);

  return urlParam || null;
};
