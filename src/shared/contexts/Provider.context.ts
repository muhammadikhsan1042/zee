import { QueryProvider, stacker } from "@pensiel/supports/v1";

const providers = [
  QueryProvider,
];

const ContextProvider = stacker(...providers);

export default ContextProvider;
