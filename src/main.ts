import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./style.css";
//
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1000,
  easing: "ease-in-out",
  once: false,
  mirror: true,
  offset: 100,
  anchorPlacement: "top-bottom",
});

const app = createApp(App);

app.use(router);

app.mount("#app");
