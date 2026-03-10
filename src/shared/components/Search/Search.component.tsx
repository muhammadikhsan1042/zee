import { t } from "@shared/utilities";
import {
  debounce,
  Icon,
  Portal,
  TextField,
  useQuery,
} from "@pensiel/supports/v1";
import { ChangeEvent, memo } from "react";

import * as styles from "./Search.module.css";
import { SearchComponent } from "./Search.type";

const Search: SearchComponent = memo(() => {
  const [{ sq }, setQuery] = useQuery<{ sq: string }>();

  const db = debounce(
    (e: ChangeEvent<HTMLInputElement>) => setQuery("sq", e.target.value),
    1000,
  );

  return (
    <Portal query="#OeZWsKMDmInCgWwPoJyu">
      <div className={styles["zee-search-local-component"]}>
        <TextField
          id="header-search"
          type="search"
          placeholder={t("GLOBAL.SEARCH")}
          onChange={db}
          defaultValue={sq}
          endAdornment={
            <Icon
              id={`zee-search-local-component__search-icon__${String.random(4)}`}
              name="search"
            />
          }
        />
      </div>
    </Portal>
  );
});

export default Search;
