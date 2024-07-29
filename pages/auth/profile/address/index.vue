<script setup lang="ts">

const city = {"id":74,"order":1,"name":"القاهرة","lat":"27.63502","lng":"38.55060002","is_active_user":true}

</script>
<template>
  <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
    <v-container>
      <span class="text-primary font-weight-bold">اضافه عنوان </span>

      <div class="custom-table-head mt-16">
        <div class="custom-table-row-title">
          <span>الدوله</span>
          <span>المدينه</span>
          <span>الحاله</span>
        </div>


        <div class="d-flex justify-center justify-md-end ps-5">
          <UserOrdersFormsAddAddressForm>
            <template v-slot="activatorProps">
              <v-btn v-if="$vuetify.display.mobile" icon class="text-surface" v-bind="activatorProps" height="55">
                <v-icon color="primary" size="40">mdi-plus-circle</v-icon>
              </v-btn>
              <v-btn v-else rounded="lg" color="primary" height="55" block class="text-surface" v-bind="activatorProps"
                variant="flat">
                <template v-slot:prepend>
                  <v-icon size="30"> mdi-plus-circle</v-icon>
                </template>
                اضافه عنوان جديد</v-btn>
            </template>
          </UserOrdersFormsAddAddressForm>
        </div>

      </div>
      <div class="custom-table-body">
        <div class="custom-table-row" v-for="index in 5">
          <span>مصر</span>
          <span>طنطا</span>
          <span> نشط</span>
          <div class="option">
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-icon v-bind="props" color="primary">mdi-dots-vertical</v-icon>
              </template>

              <v-list rounded="lg" class="pa-0">
                <v-list-item class="pa-0">
                  <UserOrdersFormsAddAddressForm :city="city">
                    <template v-slot="activatorProps">
                      <v-btn v-bind="activatorProps" width="125" append-icon="mdi-pencil" variant="text" height="30">
                        تعديل
                      </v-btn>
                    </template>

                  </UserOrdersFormsAddAddressForm>
                </v-list-item>
                <v-divider></v-divider>
                <v-list-item class="pa-0">
                  <v-btn width="125" append-icon="mdi-trash-can-outline" color="error" variant="text" height="30">
                    حذف
                  </v-btn>
                </v-list-item>
                <!-- <v-list-item>
                  <v-list-item-title class="px-3 py-2 font-weight-bold pointer">
                    تعديل
                    <v-icon>mdi-pencil</v-icon>
                  </v-list-item-title>
                  <v-divider></v-divider>
                  <v-list-item-title class="text-red px-3 pt-3 font-weight-bold pointer">حذف
                    <v-icon color="red" class="pr-5">mdi-trash-can-outline</v-icon></v-list-item-title>
                </v-list-item> -->
              </v-list>
            </v-menu>
          </div>
        </div>
      </div>
    </v-container>
  </v-sheet>
</template>

<style scoped lang="scss">
.custom-table-head {
  display: grid;
  grid-template-columns: 3fr 1fr;

  .custom-table-row-title {
    height: 55px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background-color: #f5f5f5;
    padding: 1rem 2rem;
    box-shadow: 0 0 0 1.5px rgb(var(--v-theme-primary));
    border-radius: 10px;
    font-size: 1.2rem;
    font-weight: 500;

    @include media-breakpoint-up(xs) {
      font-size: 1rem;

    }

    @include media-breakpoint-up(md) {
      font-size: 1.1rem;

    }

    @include media-breakpoint-up(lg) {
      font-size: 1.2rem;

    }

  }
}

.custom-table-body {
  margin-top: 50px;

  .custom-table-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background-color: #f5f5f5;
    margin-bottom: 20px;
    padding: 1rem 2rem;
    font-size: 1rem;

    .option {
      display: flex;
      align-items: end;
      justify-content: end;

    }
  }
}
</style>
