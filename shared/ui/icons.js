import { h } from "vue";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import paths from "../../src/assets/icons/mdi.json";

// Keep existing mdi-* names, including localized data, without loading an icon font.
export const icons = {
  defaultSet: "portfolio",
  aliases,
  sets: {
    portfolio: {
      component: (props) => h(mdi.component, { ...props, icon: paths[props.icon] || props.icon }),
    },
  },
};
