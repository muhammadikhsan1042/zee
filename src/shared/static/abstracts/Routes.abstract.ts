export abstract class ROUTES {
  static readonly INDEX = "";

  static readonly OTHER = "*";

  static readonly AUTH = {
    INDEX: "auth",
    LOGIN: "login",
    REGISTER: "register",
    CONFIRMATION: "confirm",
    FORGOT: "forgot",
    VERIFY: "verify/:{0}",
  };

  static readonly EDITOR = {
    INDEX: "editor",
  };

  static readonly PRODUCT = {
    PHYSICAL: {
      INDEX: "physical-product",
      CREATE: "create",
    },
    DIGITAL: {
      INDEX: "digital-product",
      CREATE: "create",
    },
    SERVICE: {
      INDEX: "service-product",
      CREATE: "create",
    },
  };

  static readonly ANALYTICS = {
    INDEX: "analytics",
  };

  static readonly APPEARANCE = {
    INDEX: "appearance",
  };

  static readonly SETTING = {
    INDEX: "setting",
  };

  static readonly ERROR = {
    INDEX: "error",
    NOACCESS: "noaccess",
  };

  static readonly NAVIGATE = {
    BACK: -1,
    RELOAD: 0,
    NEXT: 1,
  };
}
