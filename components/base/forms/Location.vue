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
  west: -130.0,
});
const isWithinBounds = (position) => {
  return (
    position.lat() <= allowedBounds.value.north &&
    position.lat() >= allowedBounds.value.south &&
    position.lng() <= allowedBounds.value.east &&
    position.lng() >= allowedBounds.value.west
  );
};

const openDialog = () => {
  if (props.disabled) return;
  // console.log("open");
  dialog.value = true;
  const timeout = setTimeout(() => {
    clearTimeout(timeout);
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
      zoomControl: false,
      mapTypeControl: false,
      streetViewControl: false,
      scaleControl: true,
      fullscreenControl: false,
      gestureHandling: "greedy",
      // mapTypeControlOptions: {
      //   // style: google.maps.MapTypeControlStyle.DROPDOWN_MENU,
      //   position: google.maps.ControlPosition.LEFT_TOP,
      // },
      //   streetViewControlOptions: {
      //   position: google.maps.ControlPosition.LEFT_TOP,
      // },
    };

    /*==| INITIAL MAP |==*/
    map.value = new google.maps.Map(mapEl, mapOptions);
    geocoder.value = new google.maps.Geocoder();

    // const marker = new google.maps.Marker({
    //   position: new google.maps.LatLng(center.value),
    //   map: map.value,
    //   icon: icons.iconMarkerPrimary,
    //   // optimized: false // Ensure marker is re-rendered on each position change
    //   draggable: true,
    //   clickable: true,
    // });

    // Function to reposition the marker at the map's center
    const updateMarkerPosition = async () => {
      await geocodeCountryFromMarkerLocation(map.value.getCenter());
      if (!isWithinCountry.value) {
        map.value.setCenter(center.value);
        return;
      }

      // map.value.setCenter(marker.getPosition());
      // console.log(map.value.get)
      await getAddressFromLatLng(map.value.getCenter());

      fullAddress.value.lat = map.value.getCenter().lat().toString();
      fullAddress.value.lng = map.value.getCenter().lng().toString();

      setLocation();
    };

    // Create a bounding box with sides ~10km away from the center point
    const defaultBounds = {
      north: center.value.lat + 1,
      south: center.value.lat - 1,
      east: center.value.lng + 1,
      west: center.value.lng - 1,
    };
    const input = document.getElementById("pac-input");

    // Create the search box and link it to the UI element.
    const searchBox = new google.maps.places.SearchBox(input);

    map.value.controls[google.maps.ControlPosition.LEFT_TOP].push(input);
    // Bias the SearchBox results towards current map's viewport.
    map.value.addListener("bounds_changed", () => {
      searchBox.setBounds(map.value.getBounds());
    });

    // Listen for the event fired when the user selects a prediction and retrieve
    // more details for that place.
    searchBox.addListener("places_changed", async () => {
      const places = searchBox.getPlaces();

      console.log(places);

      if (places.length == 0) {
        return;
      }

      // For each place, get the icon, name and location.
      const bounds = new google.maps.LatLngBounds();

      places.forEach((place) => {
        if (!place.geometry || !place.geometry.location) {
          console.log("Returned place contains no geometry");
          return;
        }

        if (place.geometry.viewport) {
          // Only geocodes have viewport.
          bounds.union(place.geometry.viewport);
        } else {
          bounds.extend(place.geometry.location);
        }
      });
      map.value.fitBounds(bounds);
      // marker.setPosition(map.value.getCenter())
      await geocodeCountryFromMarkerLocation(map.value.getCenter());
      if (!isWithinCountry.value) {
        map.value.setCenter(center.value);
        await getAddressFromLatLng(map.value.getCenter());
        fullAddress.value.lat = center.value.lat.toString();
        fullAddress.value.lng = center.value.lng.toString();
        setLocation();

        return;
      }
      fullAddress.value.lat = map.value.getCenter().lat().toString();
      fullAddress.value.lng = map.value.getCenter().lng().toString();
      fullAddress.value.title =
        places[0].name + ", " + places[0].formatted_address;
      setLocation();
    });

    await geocodeCountryFromMyLocation();

    // markersData.forEach(data => {
    //     new google.maps.Marker({
    //         position: new google.maps.LatLng(data.position),
    //         map: map.value,
    //         icon: data.icon
    //     });
    // });
    // marker.addListener("dragend", async () => {

    //   await geocodeCountryFromMarkerLocation(marker.getPosition());
    //   if (!isWithinCountry.value) {

    //     map.value.setCenter(center.value);
    //     marker.setPosition(center.value)

    //     return
    //   }

    //   map.value.setCenter(marker.getPosition());
    //   // console.log(map.value.get)
    //   await getAddressFromLatLng(marker.getPosition());

    //   fullAddress.value.lat = marker.getPosition().lat().toString();
    //   fullAddress.value.lng = marker.getPosition().lng().toString();

    //   setLocation();
    //   // console.log(fullAddress.value);
    // });
    // marker.addListener("click", async () => {
    //   await geocodeCountryFromMarkerLocation(marker.getPosition());
    //   if (!isWithinCountry.value) {

    //     map.value.setCenter(center.value);
    //     marker.setPosition(center.value)

    //     return
    //   }
    //   map.value.setCenter(marker.getPosition());
    //   // console.log(map.value.get)
    //   await getAddressFromLatLng(marker.getPosition());
    //   fullAddress.value.lat = marker.getPosition().lat().toString();
    //   fullAddress.value.lng = marker.getPosition().lng().toString();

    //   setLocation();
    //   // console.log(fullAddress.value);
    // });
    // Update the marker position on map events
    google.maps.event.addListener(map.value, "idle", function () {
      updateMarkerPosition();
    });

    // If you want to update marker on zoom, drag, and other map events
    google.maps.event.addListener(map.value, "zoom_changed", function () {
      updateMarkerPosition();
    });
    google.maps.event.addListener(map.value, "dragend", function () {
      updateMarkerPosition();
    });

    // Initial marker position update
    updateMarkerPosition();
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
  await geocoder.value.geocode(
    { location: center.value },
    (results, status) => {
      if (status === "OK") {
        results.forEach((item) => {
          if (item.types.includes("country")) {
            // console.log(item)
            // console.log(item.formatted_address)
            savedEnterCountry.value = item.formatted_address;
          }
        });
      } else {
        console.log("Geocoder failed due to: " + status);
      }
    }
  );
};
const geocodeCountryFromMarkerLocation = async (position) => {
  await geocoder.value.geocode({ location: position }, (results, status) => {
    if (status === "OK") {
      results.forEach((item) => {
        if (item.types.includes("country")) {
          // console.log(item)
          // console.log(item.formatted_address)
          if (savedEnterCountry.value !== item.formatted_address) {
            isWithinCountry.value = false;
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
        console.log("bounds", countryBounds);
        console.log("bounds", allowedBounds.value);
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

watch(
  props,
  (newValue, oldValue) => {
    if (newValue.modelValue) {
      fullAddress.value = props.modelValue;
      center.value.lat = parseFloat(props.modelValue.lat);
      center.value.lng = parseFloat(props.modelValue.lng);
      inputValue.value = fullAddress.value.title;
    } else {
      fullAddress.value = {};
      inputValue.value = null;
    }
  },
  { deep: true }
);

onMounted(() => {
  getLocation();

  if (props.modelValue) {
    fullAddress.value = props.modelValue;
    center.value.lat = parseFloat(props.modelValue.lat);
    center.value.lng = parseFloat(props.modelValue.lng);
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
  <label class="text-h6 font-weight-medium"
    >{{ props.label }}
    <v-icon color="error" size="10" v-if="required">mdi-asterisk</v-icon></label
  >

  <v-text-field
    @click="openDialog"
    :readonly="true"
    variant="solo-filled"
    height="55"
    color="primary"
    :placeholder="!!fullAddress.title ? fullAddress.title : placeholder"
    :rules="requiredRule()"
    v-model="inputValue"
    class="mt-1"
  >
    <template v-slot:prepend-inner>
      <v-icon color="primary">mdi-map-marker-outline</v-icon>
    </template>
  </v-text-field>

  <template v-if="!$vuetify.display.mobile">
    <v-dialog v-model="dialog" max-width="1000">
      <template v-slot:default="{ isActive }">
        <div class="text-end">
          <v-btn
            @click="isActive.value = false"
            size="x-small"
            color="primary"
            variant="elevated"
            class="text-white mb-2 preview-image-dialog-close-btn"
            icon="mdi-close"
          ></v-btn>
          <v-card rounded="xl" class="position-relative">
            <input
              id="pac-input"
              type="text"
              class="controls rounded-xl"
              placeholder="Search for address"
            />
            <div id="get-location-map"></div>
            <img :src="icons.iconMarkerPrimary" alt="" class="marker-img" />
          </v-card>
        </div>
      </template>
    </v-dialog>
  </template>
  <template v-else>
    <v-dialog transition="dialog-bottom-transition" fullscreen v-model="dialog">
      <template v-slot:default="{ isActive }">
        <div class="dialog-card-wrap-mobile">
          <v-sheet width="100%" height="65px" color="surface" class="dialog-card-wrap-mobile-appbar d-flex align-center justify-center">
            <NuxtLink width="10%" @click="$router.back()" class="text-primary pointer text-decoration-none " 
                :ripple="false">
                <v-icon color="primary" :icon="$vuetify.locale.isRtl ? 'mdi-arrow-right' : 'mdi-arrow-left'"></v-icon>
            </NuxtLink>
            <input
              id="pac-input"
              type="text"
              class="controls rounded-xl"
              placeholder="Search for address"
            />
          </v-sheet>
          <div id="get-location-map" class="mobile"></div>
          <img :src="icons.iconMarkerPrimary" alt="" class="marker-img" />
          <v-btn
          @click="isActive.value = false"
            color="primary"
            width="75%"
            height="45"
            rounded="lg"
            class="set-location-btn text-white"
            >
              <template v-slot:prepend>
                <v-icon  size="17" class="mt-1" >mdi-crosshairs-gps</v-icon>
              </template>  
            Set Location
            </v-btn
          >
        </div>
      </template>
    </v-dialog>
  </template>
</template>

<style lang="scss">
.dialog-card-wrap-mobile {
  width: 100vw;
  height: 100vh;
  position: relative;

  .dialog-card-wrap-mobile-appbar {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
  }

  .set-location-btn {
    position: absolute;
    bottom: 3%;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }
}
#get-location-map {
  width: 100%;
  height: 75vh;

  &.mobile {
    height: 100%;
  }
}

.marker-img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  object-fit: contain;
  z-index: 1;
}
.pac-card {
  height: 50px;
  background-color: #fff;
  border: 0;
  border-radius: 2px;
  box-shadow: 0 1px 4px -1px rgba(0, 0, 0, 0.3);
  margin: 10px;
  padding: 0 0.5em;
  font: 400 18px Roboto, Arial, sans-serif;
  overflow: hidden;
  font-family: Roboto;
  padding: 0;
}
.pac-container {
  padding-bottom: 12px;
  margin-right: 12px;
  z-index: 9999;
}
.pac-controls {
  display: inline-block;
  padding: 5px 11px;
}
.pac-controls label {
  font-family: Roboto;
  font-size: 13px;
  font-weight: 300;
}

#pac-input {
  height: 40px !important;
  background-color: #fff;
  font-family: Roboto;
  font-size: 15px;
  font-weight: 300;
  padding: 0 11px 0 13px;
  text-overflow: ellipsis;
  width: 80%;
  margin: 15px;
  box-shadow: 0 0 15px #0000002e, 0 0 0 1px rgb(var(--v-theme-primary));
  box-sizing: border-box;
  outline: none;
  border: none;
  position: absolute;
}

/* #pac-input:focus {
  border-color: #4d90fe;
} */
</style>
