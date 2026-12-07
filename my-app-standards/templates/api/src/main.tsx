async function enableMocking() {
  if (!import.meta.env.DEV || import.meta.env.VITE_API_MOCKING !== "enabled") return;
  const { worker, useScenario } = await import("./mocks/browser");
  useScenario(new URLSearchParams(location.search).get("mock"));
  await worker.start({ onUnhandledRequest: "error" });
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(<App />);
});
