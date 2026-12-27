import React, { Suspense } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "./Layout/Header";
import Footer from "./Layout/Footer";
import Loading from "./pages/UI/Loading";

const Auth = React.lazy(() => import("./pages/Auth/Auth"));
const Welcome = React.lazy(() => import("./pages/Welcome/Welcome"));
const Contact = React.lazy(() => import("./pages/Contact"));
const VerifyEmail = React.lazy(() => import("./pages/Auth/VerifyEmail"));
const VerifyLinkSend = React.lazy(() => import("./pages/Auth/VerifyLinkSend"));
const ForgetPassword = React.lazy(() => import("./pages/Auth/ForgetPassword"));
const ExpensesForm = React.lazy(() => import("./pages/Expenses/ExpensesForm"));

function App() {
  const isLogin = useSelector((state) => state.auth.token);
  const theme = useSelector((state) => state.theme.theme);
  const premium = useSelector((state) => state.expense.premiumButton);
  return (
    <div
      className="app-shell"
      data-theme={premium && theme && isLogin ? "dark" : "light"}
    >
      <Header />
      <main className="page-content">
        <Suspense fallback={<Loading>Loading your workspace...</Loading>}>
          <Switch>
            <Route path="/" exact>
              {isLogin ? <Redirect to="/welcome" /> : <Auth />}
            </Route>
            <Route path="/welcome">
              {isLogin ? <Welcome /> : <Redirect to="/" />}
            </Route>
            <Route path="/contact">
              {isLogin ? <Contact /> : <Redirect to="/" />}
            </Route>
            <Route path="/verifymail">
              {isLogin ? <VerifyEmail /> : <Redirect to="/" />}
            </Route>
            <Route path="/linksend">
              {isLogin ? <VerifyLinkSend /> : <Redirect to="/" />}
            </Route>
            <Route path="/forget_pass">
              <ForgetPassword />
            </Route>
            <Route path="/expenses">
              {isLogin ? <ExpensesForm /> : <Redirect to="/" />}
            </Route>
            <Route path="*">
              <Redirect to="/" />
            </Route>
          </Switch>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
export default App;
