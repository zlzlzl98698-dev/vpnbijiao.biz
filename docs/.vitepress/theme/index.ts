import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './styles/custom.css';

import StatusBadge from './components/StatusBadge.vue';
import AffiliateCTA from './components/AffiliateCTA.vue';
import SourceNote from './components/SourceNote.vue';
import RelatedArticles from './components/RelatedArticles.vue';
import SearchPanel from './components/SearchPanel.vue';
import ObservatoryReport from './components/ObservatoryReport.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import VpnDirectory from './components/VpnDirectory.vue';
import ClientDirectory from './components/ClientDirectory.vue';
import CompareCenter from './components/CompareCenter.vue';
import PricingExplorer from './components/PricingExplorer.vue';
import ToolWorkbench from './components/ToolWorkbench.vue';
import HomePage from './components/HomePage.vue';
import AutoLinkBridge from './components/AutoLinkBridge.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('StatusBadge', StatusBadge);
    app.component('AffiliateCTA', AffiliateCTA);
    app.component('SourceNote', SourceNote);
    app.component('RelatedArticles', RelatedArticles);
    app.component('SearchPanel', SearchPanel);
    app.component('ObservatoryReport', ObservatoryReport);
    app.component('BrandDirectory', BrandDirectory);
    app.component('VpnDirectory', VpnDirectory);
    app.component('ClientDirectory', ClientDirectory);
    app.component('CompareCenter', CompareCenter);
    app.component('PricingExplorer', PricingExplorer);
    app.component('ToolWorkbench', ToolWorkbench);
    app.component('HomePage', HomePage);
    app.component('AutoLinkBridge', AutoLinkBridge);
  }
} satisfies Theme;
