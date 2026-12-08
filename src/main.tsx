import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import "styles/app.scss";
import { store } from "store";
import App from "App";
import LoadingMask from "components/LoadingMask";

const persistor = persistStore(store);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
        <LoadingMask />
      </PersistGate>
    </Provider>
  </StrictMode>
);
