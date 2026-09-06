import localFont from "next/font/local";

export const amazonEmberDuospace = localFont({
  src: [
    {
      path: "../fonts/Amazon Ember Duospace.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember Duospace Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-amazon-ember-duospace",
  display: "swap",
});

const amazonEmber = localFont({
  src: [
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_Lt.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_Rg.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_RgIt.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_Md.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_MdIt.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_Bd.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_BdIt.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_He.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-amazon-ember",
  display: "swap",
});

export const amazonEmberDisplay = localFont({
  src: [
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_He.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../fonts/Amazon Ember-20260709T211414Z-2-001/Amazon Ember/AmazonEmber_HeIt.ttf",
      weight: "800",
      style: "italic",
    },
  ],
  variable: "--font-amazon-ember-display",
  display: "swap",
});

export default amazonEmber;
