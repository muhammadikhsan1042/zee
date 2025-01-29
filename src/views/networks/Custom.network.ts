import { Network, NetworkConfig } from "@pensiel/supports/v1";
import { LocalStorage } from "@shared/utilities";

class CustomNetwork extends Network {
  protected readonly identifier;

  constructor(baseURL: string, host?: string, config?: NetworkConfig) {
    const identifier = LocalStorage.getIdentifier();
    const costumConfig: NetworkConfig = {
      ...config,
      headers: {
        ...config?.headers,
        "z-request-identity": identifier ?? "",
      },
    };
    super(baseURL, host, costumConfig);
    this.identifier = identifier;
  }
}

export default CustomNetwork;
