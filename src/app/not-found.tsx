import { assetUrl } from "@/lib/utils";
import Spline from "@splinetool/react-spline";
import React, { Suspense } from "react";

const NotFoundPage = () => {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Spline scene={assetUrl("/assets/404.spline")} style={{ height: "100vh" }} />
      </Suspense>
    </>
  );
};

export default NotFoundPage;
