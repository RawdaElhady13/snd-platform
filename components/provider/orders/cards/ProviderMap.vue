<script setup>
import * as gmaps from "@googlemaps/js-api-loader";
import { icons } from "~/core/manager/AssetsManager";
const { Loader } = gmaps;
const {locale}=useLocale()

const config = useRuntimeConfig();

const center = ref({ lat: 0, lng: 0 });
const map = ref(null);



const initializeGoogleMap = async () => {
  const loader = new Loader({
    apiKey: config.public.googleMapsApiKey,
    version: "weekly",
    libraries: ["drawing", "geometry", "places", "visualization"],
    language: locale,
    region: "EG",
  });

  // Initialize the geocoder

  loader.load().then(async () => {
    /*==| INITIAL MAP ELEMENT |==*/
    const mapEl = document.querySelector("#direct-request-header-map");

    /*==| SET MAP OPTIONS |==*/
    const mapOptions = {
      zoom: 17,
      center: new google.maps.LatLng(center.value),
      mapTypeId: google.maps.MapTypeId.satellite,
      zoomControl: false,
      mapTypeControl: false,
      streetViewControl: false,
      scaleControl: true,
      fullscreenControl: false,
      gestureHandling: "greedy",
    };

    /*==| INITIAL MAP |==*/
    map.value = new google.maps.Map(mapEl, mapOptions);


  });
};
const getLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      console.log("lat", position.coords.latitude);
      console.log("lng", position.coords.longitude);

      center.value.lat = position.coords.latitude;
      center.value.lng = position.coords.longitude;
      initializeGoogleMap();

    });
  } else {
  }
};

onMounted(() => {
  getLocation();
});
</script>



<template>
  <v-card class="direct-request-header-map-card " width="100%"    elevation="0" rounded="0">
    <div id="direct-request-header-map"></div>
    <div class="overlay">
      <img :src="icons.iconMarkerPrimary" alt="" class="marker-img" />
    </div>
  </v-card>
</template>



<style lang="scss" scoped>
.direct-request-header-map-card {
  position: relative;
  aspect-ratio: 2/1;
  max-height: 500px;

  #direct-request-header-map {
    width: 100%;
    height: 100%;
  }

  .overlay {
    width: 100%;
    height: 100%;
    background-color: #0000004c;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 999 !important;


    .marker-img {
      width: 25px;
      height: 50px;
      object-fit: contain;
      display: block;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
}
</style>