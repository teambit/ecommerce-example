import { HarmonyPlatform } from '@bitdev/harmony.harmony-platform';
import { KubernetesAspect } from '@bitdev/symphony.deployers.kubernetes';
import { NodeJSRuntime } from '@bitdev/harmony.runtimes.nodejs-runtime';
import { BrowserRuntime } from '@bitdev/harmony.runtimes.browser-runtime';
import { SymphonyPlatformAspect } from '@bitdev/symphony.symphony-platform';
import { ProductsAspect } from '@shop-online/products.products';
import { SportsShoesPlatformAspect } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { SearchAspect } from '@shop-online/search.search';
import { ShoppingCartAspect } from '@shop-online/shopping-cart.shopping-cart';

/**
 * Compose the sports-shoes platform.
 */    
export const SportsShoes = HarmonyPlatform.from({
  name: 'sports-shoes',

  platform: [SymphonyPlatformAspect, {
    name: 'Sports Shoes',
    slogan: 'Run Faster, Jump Higher',
    domain: 'sports-shoes.shop-online.com',
    logo: 'https://static.bit.dev/extensions-icons/sports-shoes.svg',
  }],

  runtimes: [
    new BrowserRuntime(), 
    new NodeJSRuntime()
  ],

  aspects: [
    // Features composed into the platform
    ProductsAspect,
    SportsShoesPlatformAspect,
    SearchAspect,
    ShoppingCartAspect,

    // To deploy the platform on a Kubernetes cluster, use the official Kubernetes deployer 
    // for Harmony. @see https://bit.cloud/bitdev/symphony/deployers/kubernetes
    [KubernetesAspect, {
      /**
       * kubernetes auth
       */
      auth: {
        basic: {
          /**
           * certificate
           */
          certificate: process.env.KUBE_CERTIFICATE_AUTHORITY_DATA,

          /**
           * server
           */
          server: process.env.KUBE_SERVER,

          /**
           * token
           */
          token: process.env.KUBE_USER_TOKEN,
        },
      },
      
      /**
       * docker config for creating and pushing
       * images from the build pipeline.
       */
      docker: {
        /**
         * prefix to use for docker images.
         */
        imagePrefix: 'sportsshoesapp',

        /**
         * docker auth
         */
        auth: {
          username: process.env.DOCKERHUB_USERNAME,
          password: process.env.DOCKERHUB_TOKEN,
        },
      },
    }],     
  ],
});

export default SportsShoes;