import type { OrderOption } from "~/interfaces/user/orders/orderOptions.interface";
import NumberInputTextField from "~/components/base/forms/NumberInputTextField.vue";
import Location from "~/components/base/forms/Location.vue";
import DateTextField from "~/components/base/forms/DateTextField.vue";
import PhoneTextField from "~/components/base/forms/PhoneTextField.vue";
import SelectOptions from "~/components/base/forms/SelectOptions.vue";
import TextInputWithTextField from "~/components/base/forms/TextInputWithTextField.vue";
import TimeTextField from "~/components/base/forms/TimeTextField.vue";
import UploadPhotoTextField from "~/components/base/forms/UploadPhotoTextField.vue";
import CheckBoxTextField from "~/components/base/forms/CheckBoxTextField.vue";
import UploadFileTextField from "~/components/base/forms/UploadFileTextField.vue";
import DateTimeTextField from "~/components/base/forms/DateTimeTextField.vue";

export const dynamicTextFieldComponent = (orderOption: OrderOption) => {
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
  if (orderOption.type === "number") return NumberInputTextField;
  if (orderOption.type === "select") return SelectOptions;
  if (orderOption.type === "text") return TextInputWithTextField;
    if (orderOption.type === "multicheckbox") return CheckBoxTextField;
    if (orderOption.type === "multiselect") return CheckBoxTextField;
  if (orderOption.type === "date") return DateTextField;
  if (orderOption.type === "datetime") return DateTimeTextField;
    if (orderOption.type === "time") return TimeTextField;
  if (orderOption.type === "number") return PhoneTextField;
  if (orderOption.type === "image") return UploadPhotoTextField;
  if (orderOption.type === "multi_image") return UploadPhotoTextField;
  if (orderOption.type === "file") return UploadFileTextField;

  return NumberInputTextField;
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
