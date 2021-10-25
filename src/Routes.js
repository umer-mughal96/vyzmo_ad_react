import React, { Suspense, lazy } from "react";
import {
  Route,
  Switch,
  withRouter,
} from "react-router-dom";
import Loader from "./components/Loader/Loader";
const Landing = lazy(() => import("./screens/Landing"));
const NewCampaign = lazy(() => import("./screens/NewCampaign/NewCampaign"));
const NewAd = lazy (() => import("./screens/NewAd/NewAd"));
const AdSet = lazy (() => import("./screens/AdSet/AdSet"));
const Login = lazy (() => import("./screens/Login/Login"));

const Routes = withRouter(() => {
  return (
        <Suspense fallback={<Loader />}>
          <Switch>
            <Route exact path="/" component={Landing} />
            <Route path="/newcampaign" component={NewCampaign} />
            <Route path="/newad" component={NewAd} />
            <Route path="/adset" component={AdSet} />
            <Route path="/login" component={Login}/>
          </Switch>
        </Suspense>
  );
});

export default Routes;
