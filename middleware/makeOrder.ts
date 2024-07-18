import RoutesManager from "~/core/manager/RoutesManager";
import { useMakeOrderStore } from "./../stores/makeOrder";

export default defineNuxtRouteMiddleware(async (from, to) => {
  if (process.server) return;

  const LocalePath = useLocalePath();
  const makeOrderStore = useMakeOrderStore();

  const { selectedParentService, selectedChildService } =
    storeToRefs(makeOrderStore);

  if (!selectedParentService.value && !selectedChildService.value)
    return navigateTo(LocalePath(RoutesManager.categories));
});
