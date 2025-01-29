import { reactotronRedux } from "reactotron-redux";
import Reactotron, { trackGlobalErrors } from "reactotron-react-js";

const reactotron = Reactotron
  .configure({
    name: "Inviatan Dashboard",
    environment: "development",
  })
  .use(reactotronRedux())
  .use(trackGlobalErrors({}))
  .connect();

export default reactotron;
