<script setup>
import { icons } from '~/core/manager/AssetsManager'
import { Loader } from "@googlemaps/js-api-loader"


const config = useRuntimeConfig();
const props = defineProps(['modelValue', 'placeholder', 'label', 'default-location'])
const emit = defineEmits(['update:modelValue', 'set-location'])

const center = ref({ lat: 0, lng: 0 })
const map = ref(null);
const markersData = [
    { position: { lat: 40.7128, lng: -74.0060 }, icon: icons.iconMarkerPrimary }, // New York
    { position: { lat: 34.0522, lng: -118.2437 }, icon: icons.iconMarkerPrimary }, // Los Angeles
    { position: { lat: 41.8781, lng: -87.6298 }, icon: icons.iconMarkerPrimary }   // Chicago
];
const markers = ref([]);
const geocoder = ref(null);
const fullAddress = ref({})



const openDialog = () => {
    setTimeout(() => {
        showListingsOnMap()
    }, 300);
}
const showListingsOnMap = async () => {
    const loader = new Loader({
        apiKey: config.public.googleMapsApiKey,
        version: "weekly",
        libraries: ['drawing', 'geometry', 'places', 'visualization'],
        language: 'ar',
        region: 'EG'
    });
    // Initialize the geocoder
    
    loader.load()
    .then(() => {
        console.log('Map Loaded')
        /*==| INITIAL MAP ELEMENT |==*/
        const mapEl = document.querySelector('#get-location-map');
        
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

        const marker = new google.maps.Marker({
            position: new google.maps.LatLng(center.value),
            map: map.value,
            icon: icons.iconMarkerPrimary,
            // optimized: false // Ensure marker is re-rendered on each position change
            draggable: true,
            clickable: true
        })
        // markersData.forEach(data => {
        //     new google.maps.Marker({
        //         position: new google.maps.LatLng(data.position),
        //         map: map.value,
        //         icon: data.icon
        //     });
        // });
        marker.addListener("dragend", async () => {
            map.value.setCenter(marker.getPosition());
            // console.log(map.value.get)
            await geocodeLatLng(marker.getPosition())
            fullAddress.value.lat = marker.getPosition().lat();
            fullAddress.value.lng = marker.getPosition().lng();

            setLocation()
            console.log(fullAddress.value)
        });
        marker.addListener("click", async () => {
            map.value.setCenter(marker.getPosition());
            // console.log(map.value.get)
            await geocodeLatLng(marker.getPosition())
            fullAddress.value.lat = marker.getPosition().lat();
            fullAddress.value.lng = marker.getPosition().lng();

            setLocation()
            console.log(fullAddress.value)
        });
        // map.value.addListener("idle", () => {

        //     marker.setPosition(map.value.getCenter());
        // });
        // marker.addListener("click", () => {
        //     this.map.setZoom(18);
        //     this.map.setCenter(marker.getPosition());
        // });
    })
}
const  geocodeLatLng = async (position) => {
    await geocoder.value.geocode({ 'location': position }, (results, status) => {
        if (status === 'OK') {
            if (results[0]) {
                console.log('Address: ' + results[0].formatted_address);
                console.log('lat: ' + results[0].geometry)
                fullAddress.value.title = results[0].formatted_address;
            } else {
                console.log('No results found');
            }
        } else {
            console.log('Geocoder failed due to: ' + status);
        }
    });
}
const getLocation = () => {


    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(position => {
            console.log('lat', position.coords.latitude)
            console.log('lng', position.coords.longitude)

            center.value.lat = position.coords.latitude;
            center.value.lng = position.coords.longitude;
        });

    } else {
        // Geolocation is not supported by this browser.
    }
}
const setLocation = () => {

    emit('update:modelValue', fullAddress.value);
}

onMounted(() => {
    getLocation();
})

</script>

<template>
    <v-dialog max-width="800">
        <template v-slot:activator="{ props: activatorProps }">
            <label for="location-text-field" class="text-h6 font-weight-medium">
                {{ label }}
            </label>
            <v-text-field @click="openDialog" id="location-text-field" :readonly="true" variant="solo-filled" v-bind="activatorProps" height="55" color="primary" :placeholder="!!fullAddress.title ? fullAddress.title : placeholder">
                <template v-slot:prepend-inner>
                    <v-icon color="primary">mdi-map-marker-outline</v-icon>
                </template>
            </v-text-field>
        </template>
        <template v-slot:default="{ isActive }">
            <v-card rounded="xl">
                <div id="get-location-map"></div>
            </v-card>
        </template>
    </v-dialog>
</template>



<style scoped>
#get-location-map {
    width: 100%;
    height: 500px;
}
</style>