<template>
  <div class="edge-not-found">
    <div class="edge-not-found-panel">
      <p class="edge-not-found-code">
        404
      </p>
      <h1 class="edge-not-found-title">
        这个页面暂时偏离了轨道。
      </h1>
      <p class="edge-not-found-desc">
        当前地址没有匹配到站点页面。你可以检查路径，或者从首页重新出发。
      </p>
      <a class="edge-not-found-action" href="/">
        回到首页
      </a>
    </div>
  </div>
</template>

<style scoped>
.edge-not-found {
  display: grid;
  place-items: center;
  min-height: 100svh;
  padding: 24px;
  background: var(--va-c-bg, #fff);
  color: var(--va-c-text-1, #111);
}

.edge-not-found-panel {
  max-width: 560px;
  padding: 40px 32px;
  border: 1px solid var(--va-c-divider, #e5e7eb);
  border-radius: 16px;
  background: var(--va-c-bg-soft, #f9fafb);
  text-align: center;
}

.edge-not-found-code {
  margin: 0 0 8px;
  color: var(--va-c-primary, #9200d1);
  font-size: 56px;
  font-weight: 700;
  line-height: 1;
}

.edge-not-found-title {
  margin: 0;
  font-size: clamp(24px, 5vw, 34px);
  line-height: 1.35;
}

.edge-not-found-desc {
  margin: 16px 0 24px;
  color: var(--va-c-text-2, #4b5563);
  line-height: 1.7;
}

.edge-not-found-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--va-c-primary, #9200d1);
  color: #fff;
  text-decoration: none;
}

.edge-not-found-action:hover {
  opacity: 0.9;
}
</style>
