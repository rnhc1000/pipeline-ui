import { ClickLoggerProvider } from './context/ClickLoggerContext';
import React from "react";
import Home from "./routes/Home";

import ScrollToTop from './utils/scrollTop';

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pages from './routes/Pages';
function App() {

    const MemoizedHome = React.memo(Home);
    const MemoizedPipe = React.memo(Pages);


  return (
    <ClickLoggerProvider>


        <BrowserRouter>
          <ScrollToTop />
          <Routes>

            <Route path="/home" element={<MemoizedHome />}> </Route>
            <Route index element={<MemoizedHome />}></Route>
            <Route path="/pages" element={<MemoizedPipe />}></Route>



          </Routes>
        </BrowserRouter>
    </ClickLoggerProvider>
  );
}

export default App;
