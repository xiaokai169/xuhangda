import { defineStore } from 'pinia';
import { ref } from 'vue';

import { SetupStoreId } from '@/enum';
import { getDict } from '@/service/api';
export const dictStore = defineStore(SetupStoreId.Dict, () => {
  const dict = ref<any>({});
  const actions = {
    async getDictList(str: string) {
      try {
        if (!dict.value[str]) {
          const { error, data } = await getDict({ code: str });
          if (!error) {
            dict.value[str] = data;
          }
        }
      } catch (error) {
        console.log(error);
      }
    },
  };
  const removeDict = (str: string) => {
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    dict.value[str] = null;
  };
  return {
    ...actions,
    dict,
    removeDict,
  };
});
