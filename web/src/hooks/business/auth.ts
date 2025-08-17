import { useAuthStore } from '@/store/modules/auth';

export function useAuth() {
  const authStore = useAuthStore();

  function hasAuth(codes: string | string[],id?: string) {
    if (!authStore.isLogin) {
      return false;
    }
    if(authStore.userInfo.orgId == id){
      return true;
    }
    if (typeof codes === 'string') {
      return authStore.userInfo.buttons.includes(codes);
    }
    // 符合任意一个权限即可  权限1 是本公司创建的   权限2 是其他公司创建的然后管理员可以指定给某个角色有控制全
    return  codes.some(code => authStore.userInfo.buttons.includes(code));
  }

  return {
    hasAuth
  };
}
