import { useCallback, useContext, useState } from "react";
import GlobalStyles from "./GlobalStyles/GlobalStyles"
import ImageViewer from "./components/organisms/ImageViewer/ImageViewer"
import Loader from "./components/molecules/Loader/Loader"
import Router from "./routes/Router"
import { GlobalContext } from "./Context/GlobalContext";

function App() {
  const { isOpenViewer } = useContext(GlobalContext);
  const [showLoader, setShowLoader] = useState(true);
  const handleLoaderComplete = useCallback(() => setShowLoader(false), []);

  return (
    <>
      <GlobalStyles isOpen={isOpenViewer || showLoader} />
      {showLoader && <Loader onComplete={handleLoaderComplete} />}
      <ImageViewer />
      <Router />
    </>
  )
}

export default App
