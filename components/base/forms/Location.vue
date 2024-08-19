<script setup>
import { icons } from "~/core/manager/AssetsManager";
import * as gmaps from "@googlemaps/js-api-loader";
const { Loader } = gmaps;

const config = useRuntimeConfig();
const props = defineProps([
  "modelValue",
  "placeholder",
  "label",
  "default-location",
  "required",
  "disabled",
  "orderOptionValue",
]);
const emit = defineEmits(["update:modelValue", "set-location"]);

const inputValue = ref(null);
const center = ref({ lat: 0, lng: 0 });
const map = ref(null);
const dialog = ref(false);
const markersData = [
  { position: { lat: 40.7128, lng: -74.006 }, icon: icons.iconMarkerPrimary }, // New York
  { position: { lat: 34.0522, lng: -118.2437 }, icon: icons.iconMarkerPrimary }, // Los Angeles
  { position: { lat: 41.8781, lng: -87.6298 }, icon: icons.iconMarkerPrimary }, // Chicago
];
const markers = ref([]);
const geocoder = ref(null);
const fullAddress = ref({});
const savedEnterLocationAddress = ref(null);
const savedEnterCountry = ref(null);
const isWithinCountry = ref(true);
// Define the allowed region bounds
const allowedBounds = ref({
  north: 50.0,
  south: 20.0,
  east: -60.0,
  west: -130.0
})
const isWithinBounds = (position) => {
  return position.lat() <= allowedBounds.value.north &&
    position.lat() >= allowedBounds.value.south &&
    position.lng() <= allowedBounds.value.east &&
    position.lng() >= allowedBounds.value.west;
}

const openDialog = () => {

  if (props.disabled) return;
  // console.log("open");
  dialog.value = true;
  const timeout = setTimeout(() => {
    clearTimeout(timeout)
    initializeGoogleMap();
  }, 300);
};


const initializeGoogleMap = async () => {
  const loader = new Loader({
    apiKey: config.public.googleMapsApiKey,
    version: "weekly",
    libraries: ["drawing", "geometry", "places", "visualization"],
    language: "ar",
    region: "EG",
  });




  // Initialize the geocoder

  loader.load().then(async () => {
    console.log("Map Loaded");
    /*==| INITIAL MAP ELEMENT |==*/
    const mapEl = document.querySelector("#get-location-map");



    /*==| SET MAP OPTIONS |==*/
    const mapOptions = {
      zoom: 15,
      center: new google.maps.LatLng(center.value),
      mapTypeId: google.maps.MapTypeId.satellite,
      mapTypeControl: !1,
      mapTypeControlOptions: {
        style: google.maps.MapTypeControlStyle.DROPDOWN_MENU,
        position: google.maps.ControlPosition.LEFT_CENTER,
      },
    };

    /*==| INITIAL MAP |==*/
    map.value = new google.maps.Map(mapEl, mapOptions);
    geocoder.value = new google.maps.Geocoder();

    await geocodeCountryFromMyLocation()

    const marker = new google.maps.Marker({
      position: new google.maps.LatLng(center.value),
      map: map.value,
      icon: icons.iconMarkerPrimary,
      // optimized: false // Ensure marker is re-rendered on each position change
      draggable: true,
      clickable: true,
    });
    // markersData.forEach(data => {
    //     new google.maps.Marker({
    //         position: new google.maps.LatLng(data.position),
    //         map: map.value,
    //         icon: data.icon
    //     });
    // });
    marker.addListener("dragend", async () => {

      await geocodeCountryFromMarkerLocation(marker.getPosition());
      if (!isWithinCountry.value) {

        map.value.setCenter(center.value);
        marker.setPosition(center.value)

        return 
      }

      map.value.setCenter(marker.getPosition());
      // console.log(map.value.get)
      await getAddressFromLatLng(marker.getPosition());


      fullAddress.value.lat = marker.getPosition().lat().toString();
      fullAddress.value.lng = marker.getPosition().lng().toString();

      setLocation();
      // console.log(fullAddress.value);
    });
    marker.addListener("click", async () => {
      map.value.setCenter(marker.getPosition());
      // console.log(map.value.get)
      await getAddressFromLatLng(marker.getPosition());
      fullAddress.value.lat = marker.getPosition().lat().toString();
      fullAddress.value.lng = marker.getPosition().lng().toString();

      setLocation();
      // console.log(fullAddress.value);
    });
    // map.value.addListener("idle", () => {
    //     marker.setPosition(map.value.getCenter());
    // });
    // marker.addListener("click", () => {
    //     this.map.setZoom(18);
    //     this.map.setCenter(marker.getPosition());
    // });
  });
};
const getAddressFromLatLng = async (position) => {
  await geocoder.value.geocode({ location: position }, (results, status) => {
    if (status === "OK") {
      if (results[0]) {
        // console.log("Address: ", results);
        // console.log("Address: " + results[0].formatted_address);
        // console.log("lat: " + results[0].geometry);
        if (!savedEnterLocationAddress.value) {
          savedEnterLocationAddress.value = results;
        }
        fullAddress.value.title = results[0].formatted_address;
      } else {
        console.log("No results found");
      }
    } else {
      console.log("Geocoder failed due to: " + status);
    }
  });
};
const geocodeCountryFromMyLocation = async () => {
  await geocoder.value.geocode({ location: center.value }, (results, status) => {
    if (status === "OK") {
      results.forEach(item => {
        if (item.types.includes('country')) {
          // console.log(item)
          // console.log(item.formatted_address)
          savedEnterCountry.value = item.formatted_address
        }
      });
    } else {
      console.log("Geocoder failed due to: " + status);
    }
  });
};
const geocodeCountryFromMarkerLocation = async (position) => {
  await geocoder.value.geocode({ location: position }, (results, status) => {
    if (status === "OK") {
      results.forEach(item => {
        if (item.types.includes('country')) {
          // console.log(item)
          // console.log(item.formatted_address)
          if (savedEnterCountry.value !== item.formatted_address) {
            isWithinCountry.value = false
          } else {
            
            isWithinCountry.value = true;
          }
        }
      });
    } else {
      console.log("Geocoder failed due to: " + status);
    }
  });
};
const geocodeCountryBoundsFromMyLocation = async (countryName) => {
  return new Promise((resolve, reject) => {
    geocoder.value.geocode({ address: countryName }, (results, status) => {
      if (status === "OK" && results[0]) {
        const countryBounds = results[0].geometry.bounds;
        allowedBounds.value.north = countryBounds.getNorthEast().lat();
        allowedBounds.value.south = countryBounds.getSouthWest().lat();
        allowedBounds.value.east = countryBounds.getNorthEast().lng();
        allowedBounds.value.west = countryBounds.getSouthWest().lng();
        console.log('bounds', countryBounds)
        console.log('bounds', allowedBounds.value)
        resolve(countryBounds);
      } else {
        reject("Geocoder failed due to: " + status);
      }
    });
  });
};
const getLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      console.log("lat", position.coords.latitude);
      console.log("lng", position.coords.longitude);

      center.value.lat = position.coords.latitude;
      center.value.lng = position.coords.longitude;
      // getAddressFromLatLng(center.value);
    }); 
  } else {
    // Geolocation is not supported by this browser.
  }
};
const setLocation = () => {
  emit("update:modelValue", fullAddress.value);
  inputValue.value = fullAddress.value.title;
};


watch(props, (newValue, oldValue) => {
  if (newValue.modelValue) {
    fullAddress.value = props.modelValue;
    inputValue.value = fullAddress.value.title;
  } else {
    fullAddress.value = {};
    inputValue.value = null;
  }
}, { deep: true })

onMounted(() => {
  getLocation();

  if (props.modelValue) {
    fullAddress.value = props.modelValue;
    inputValue.value = fullAddress.value.title;
  } else {
    fullAddress.value = {};
    inputValue.value = null;
  }
});

const requiredRule = () => {
  if (!props.required) return [];
  return [(v) => !!v || "required"];
};
</script>

<template>
  <label class="text-h6 font-weight-medium">{{ props.label }} <v-icon color="error" size="10"
      v-if="required">mdi-asterisk</v-icon></label>


  <v-text-field @click="openDialog" :readonly="true" variant="solo-filled" height="55" color="primary"
    :placeholder="!!fullAddress.title ? fullAddress.title : placeholder" :rules="requiredRule()" v-model="inputValue"
    class="mt-1">
    <template v-slot:prepend-inner>
      <v-icon color="primary">mdi-map-marker-outline</v-icon>
    </template>
  </v-text-field>


  <v-dialog v-model="dialog" max-width="800">
    <v-card rounded="xl">
      <div id="get-location-map"></div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
#get-location-map {
  width: 100%;
  height: 500px;
}
</style>
