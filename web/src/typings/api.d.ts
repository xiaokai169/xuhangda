declare namespace Api {
  namespace Common {
    /** @description: 请求分页参数 */
    type PaginatingParams = {
      current: number; // 页码
      size: number; // 条数
    };
    /** @description: 分页响应体 */
    type PaginatingResponse = {
      total: number; // 总条数
    } & PaginatingParams;

    /** @description: 分页列表 */
    type PaginatingQueryRecord<T = any> = {
      records: T[];
    } & PaginatingResponse;

    /** @description: 查询时间 */
    type SearchTime = {
      startTime?: number; // 开始时间
      endTime?: number; // 结束时间
    };

    /** @description: 公共字段 */
    type ColumnId = {
      id: string; // 主键
    };
    type ColumnFields = {
      createdAt: string; // 创建时间
      updatedAt?: string; // 更新时间
    } & ColumnId;
    /** common record */
    type CommonRecord<T = any> = ColumnFields & T;
  }

  /** @description: 身份鉴权 */
  namespace Auth {
    /** @description: 登录 token */
    type LoginToken = {
      token: string;
    };

    /** @description: 登录用户信息 */
    type UserInfo = Omit<SystemManage.UserManage, 'password' | 'token'> & {
      buttons: string[]; // 按钮权限
      roles: string[]; // 角色编码
    };
    /** @description: 登录参数 */
    type LoginParams = {
      userName: string; // 用户名
      password: string; // 密码
      captchaCode: string; // 验证码
    };

    /** @description: 获取掘金文章参数 */
    type JuejinParams = {
      sort_type: number;
      cursor: string;
      user_id: string;
    };
  }

  /**
   * Namespace Route
   *
   * Backend api module: "route"
   */
  namespace Route {
    type ElegantConstRoute = import('@elegant-router/types').ElegantConstRoute;

    interface MenuRoute extends ElegantConstRoute {
      id: string;
    }

    interface UserRoute {
      routes: MenuRoute[];
      home: import('@elegant-router/types').LastLevelRouteKey;
    }
  }

  /** @description: 系统管理 */
  namespace SystemManage {
    /** @description: 用户管理 */
    type UserManage = Common.CommonRecord<{
      userName: string; // 用户名
      password?: string; // 密码
      cnName: string; // 中文名
      avatar: string; // 头像
      phone: string; // 电话号码
      email: string; // 邮箱
      sex: import('@/enum').SEX; // 性别
      status: import('@/enum').STATUS; // 状态
      token?: string; // token
      tags: string[]; // 标签
      city: string[]; // 城市
      address?: string; // 详细地址
      roleId: string; // 所属角色 id
      role: RoleManage; // 所属角色
      orgId: string; // 所属组织 id
      organization: Api.Administrative.Organization; // 所属组织
      postId: string; // 所属岗位 id
      post: Api.Administrative.PostManage; // 所属岗位
      sort: number; // 排序
      loginCount: number; // 登录次数
      lastIp?: string; // 最后一次登录 ip
      lastLoginAt?: string; // 最后登录时间
    }>;
    /** @description: 查询参数 */
    type UserManageSearchParams = Partial<Pick<UserManage, 'userName' | 'status'>> & Api.Common.PaginatingParams;
    type DictTypeSearch = {
      name?: string; // 类型名称
      code?: string; // 类型code
      is_enabled?: Boolean; // true false  启用   未启用
      createdAt?: string;
      updatedAt?: string;
    };
    type DictType = DictTypeSearch & Api.Common.PaginatingParams;
    type ResourceDictType = {
      code: string;
      id: number;
      is_del: string;
      is_enabled: string;
      name: string;
      sort: string;
      createdAt: string;
      updatedAt: string;
    };
    /** @description: 创建/更新用户 */
    type SaveUserManage = Pick<
      UserManage,
      | 'userName'
      | 'cnName'
      | 'phone'
      | 'email'
      | 'sex'
      | 'status'
      | 'sort'
      | 'city'
      | 'address'
      | 'tags'
      | 'avatar'
      | 'password'
    > &
      Partial<Pick<UserManage, 'roleId' | 'orgId' | 'postId'>> &
      Partial<Api.Common.ColumnId> & {
        confirmPassword?: string;
      };
    /** @description: 修改用户密码 */
    type ChangeUserPassword = {
      password: string; // 原密码
      newPassword: string; // 新密码
    };
    /** @description: 修改密码 */
    type EditPassword = {
      oldPassword: string; // 原密码
    } & Required<Pick<SaveUserManage, 'password' | 'confirmPassword'>>;

    /** @description: 菜单管理 */
    type MenuManage = Common.CommonRecord<{
      title: string; // 菜单名称
      type: import('@/enum').MENU_TYPE; // 菜单类型
      parentId: string | null; // 父级 id
      name?: string; // 路由名称
      path?: string; // 路由路径
      component?: string; // 组件路径
      meta?: import('vue-router').RouteMeta; // 路由元信息
      props?: {
        url: string;
      }; // IframePage 参数
      permission?: string; // 按钮权限
      sort: number; // 排序
      children?: MenuManage[];
    }>;
    /** @description: 查询参数 */
    type MenuManageSearchParams = Partial<Pick<MenuManage, 'title' | 'name'>> & Api.Common.SearchTime;
    /** @description: 创建/更新菜单 */
    type SaveMenuManage = Omit<MenuManage, keyof Api.Common.ColumnFields | 'meta' | 'props' | 'children'> &
      Partial<Api.Common.ColumnId> &
      Required<Pick<MenuManage, 'meta' | 'props'>>;

    /** @description: 角色管理 */
    type RoleManage = Common.CommonRecord<{
      name: string; // 角色名称
      code: string; // 角色编码
      description?: string; // 角色描述
      sort: number; // 排序
      permissions: string[]; // 权限
    }>;
    /** @description: 查询参数 */
    type RoleManageSearchParams = Partial<Pick<RoleManage, 'name' | 'code'>> &
      Api.Common.SearchTime &
      Api.Common.PaginatingParams;
    /** @description: 创建/更新角色 */
    type SaveRoleManage = Omit<RoleManage, keyof Api.Common.ColumnFields | 'permissions'> &
      Partial<Api.Common.ColumnId> & {
        menus: string[];
      };

    /** @description: 国际化 */
    type Internalization = Common.CommonRecord<{
      name: string; // 国际化字段
      parentId: string | null; // 父级id
      zhCN: string | null; // 中文
      enUS: string | null; // 英文
      jaJP: string | null; // 日文
      zhTW: string | null; // 繁体中文
      children?: Internalization[];
    }>;
    /** @description: 查询参数 */
    type InternalizationSearchParams = Partial<Pick<Internalization, 'name' | 'zhCN'>> & Api.Common.SearchTime;
    /** @description: 查询参数 */
    type DictTypeParams = Partial<{ name?: string; code?: string; is_enabled: string }>;
    /** @description: 创建/更新国际化 */

    /** @description: 操作日志 */
    type OperationLog = Common.CommonRecord<{
      userId: string; // 关联用户 id
      user: UserManage;
      ip: string; // ip
      action: string; // 请求动作
      method: import('@/enum').METHOD; // 请求方法
      params: Record<string, any>; // 请求参数
      os: string; // 操作系统
      browser: string; // 浏览器
      province: string; // 所在省份
      city: string; // 所在城市
      adcode: string; // 城市编码
    }>;
    /** @description: 查询参数 */
    type OperationLogSearchParams = Partial<Pick<OperationLog, 'userId' | 'method'>> &
      Api.Common.SearchTime &
      Api.Common.PaginatingParams;
    /** @description: 删除参数 */
    type OperationLogDelParams = { ids: string[] };
    /** @description:字典类型分类 保存 */
    type SaveDictType = {
      id?: string;
      name: string;
      code: string;
      is_enabled: string;
      sort: string;
    };
    type SaveDict = {
      id?: string;
      name: string;
      code: string;
      type: string;
      is_enabled: string;
      sort?: string;
    };
    type ParamDict = {
      name?: string;
      code?: string;
      type?: string;
      is_enabled?: string;
    };
    type ParamsDict = ParamDict & Api.Common.PaginatingParams;

    type ResourceDict = {
      id: number;
      name: string;
      typeName: string;
      code: string;
      type: string;
      sort: string;
      loading?: boolean;
      is_enabled: string;
      createdAt: string;
      updatedAt: string;
    };
  }
  /** @description：附件 */
  namespace Attachment {
    type ResourceAttachment = Common.CommonRecord<{
      id: number;
      name: string;
      path: string;
      org_id: string;
      createdAt: string;
      updatedAt: string;
    }>;
  }
  //
  /** @description：公司列表 */
  namespace Company {
    type ResourceCompany = Common.CommonRecord<{
      id: number;
      company_name: string;
      company_address: string;
      contact_number: string;
      createdAt: string;
      updatedAt: string;
    }>;
    type CompanyList = Common.CommonRecord<ResourceCompany[]>;

    type EditCompany = {
      id?: number | string;
      company_name?: string;
      company_address?: string;
      contact_number?: string;
    };
    type CreateCompany = {
      company_name: string;
      company_address?: string;
      contact_number: string;
    };
  }
  /** @description：项目列表 */
  namespace Project {
    type ResourceProject = {
      id: string;
      project_name: string;
      start_date: string;
      end_date: string;
      org_id: string;
      company_name: string;
      project_status: string;
      leader_id: string;
      project_description: string;
      priority: string;
      budget: number;
      actual_cost: number;
      progress: string;
      customer: string;
      contract_id: string;
      remarks: string;
      createdAt: string;
      updatedAt: string;
      organization: {
        name: any;
        id: string;
      };
      status_dict: {
        name: string;
      };
      priority_dict: {
        name: string;
      };
    };
    type EditProject = {
      employeeList: Array<{
        id: string;
        gender: string;
        phone: string;
        price: string;
        position_code_dict: Array<{ name: string }>;
      }>;
      id: string;
      project_name: string;
      start_date: string;
      end_date: string;
      org_id: string;
      project_status: string;
      leader_id: string;
      project_description: string;
      priority: string;
      budget: number;
      actual_cost: number;
      progress: string;
      customer: string;
      contract_id: string;
      remarks: string;
      createdAt: string;
      updatedAt: string;
    };
    type ParamsProject = {
      id?: string;
      project_name?: string;
      start_date?: string;
      end_date?: string;
      org_id?: string;
      project_status?: string;
      leader_id?: string;
      progress?: string;
      contract_id?: string;
      current?: number;
      size?: number;
    };
  }
  namespace Employee {
    type SaveEmployee = Omit<CreateEmployee, keyof Api.Common.ColumnFields | 'posts'> & Partial<Api.Common.ColumnId>;
    type ResourceEmployee = {
      company: string;
      name: string;
      gender: string;
      phone: string;
      idNumber: string;
      // hire_date: string;
      position_code: string;
      price: number;
      employee_category: string;
      attendance?: Array<{ signStatus: string }>;
      employee_status: string;
      createdAt: string;
      archive_number: string;
      assessmentScore: string;
      exitDate: string;
      entryDate: string;
      contract_code?: string;
      opening_bank?: string;
      bank_card?: string;
      org?: { name: string };
      project?: { name: string };
      employee_status_dict?: { name: string };
      position_code_dict?: { name: string };
      employee_category_dict?: { name: string };
      projectToEmployee?: Array<{ project_name: string }>;
    };
    type ParamsEmployee = {
      signInDate: string;
      name?: string;
      status?: string;
      gender?: string;
      age?: string;
      idNumber?: string;
      org_id?: string;
      project_id?: string;
      address?: string;
      phone?: string;
      price?: number | null;
      archive_number?: string;
      assessmentScore?: string;
      department?: string;
      position_code?: string;
      employee_status?: string;
      employee_category?: string;
      contract_code?: string;
      opening_bank?: string;
      bank_card?: string;
      entry_date?: string;
      exit_date?: string;
      remarks?: string;
    };
    type CreateEmployee = {
      name: string;
      gender: string;
      age: string;
      idNumber: string;
      org_id: string;
      address: string;
      phone: string;
      price: number | null;
      archive_number: string;
      assessmentScore: number | null;
      position_code: string;
      employee_status: string;
      employee_category?: string;
      entryDate?: string;
      exitDate?: string;
      remarks?: string;
      // resignation_reason?: string;
      // resignation_date?: string;
    };
    type EditEmployee = {};
  }
  namespace Purchase {
    type ParamsPurchase = {
      projectName?: string;
      name?: string;
      project_id?: string;
      purchase_date?: string;
      manufacturer?: string;
    };
    type PurchaseList = {
      name: string;
      project_name?: string;
      purchase_date: string;
      manufacturer: string;
      quantity: string;
      amount: string;
      remarks: string;
      createdAt: string;
    };
  }
  /** @description: 考勤记录 */
  namespace Attendance {
    type CreateAttendance = {
      org_id: string;
      project_id: string;
      employee_id: string;
      signStatus: string;
      signInDate?: string;
      remarks?: string;
    };
    type ParamsAttendance = {
      org_id?: string;
      project_id?: string;
      employee_id?: string;
      signStatus?: string;
      signInDate?: string;
      remarks?: string;
    };
    type EditAttendance = {
      id: string;
      signStatus?: string;
      signInDate?: string;
      remarks?: string;
    };
    type ResourceAttendance = {
      name: string;
      gender: string;
      phone: string;
      signStatus: string;
    };

    type SalaryType = Common.CommonRecord<{
      name: string;
      idNumber: string;
      phone: string;
      positionName: string;
      entryDate: string;
      exitDate: string;
      shouldPay: string;
      actualPay: string;
      withhold?: string | null;
      paymentOnBehalf?: string | null;
      obtain?: string | null;
      bank_card?: string;
      opening_bank?: string;
      contract_code: string;
    }>;
  }
  /** @description: 智能行政 */
  namespace Administrative {
    /** @description: 消息公告 */
    type Message = Common.CommonRecord<{
      title: string; // 标题
      content: string; // 内容
      status: import('@/enum').STATUS; // 状态
      pinned: boolean; // 是否置顶
      userId: string; // 用户 id
      user: SystemManage.UserManage;
      messageReads: MessageRead[]; // 已读公告列表
    }>;
    /** @description: 消息公告 - 查询参数 */
    type MessageSearchParams = Partial<Pick<Message, 'userId' | 'title' | 'status'>> &
      Api.Common.SearchTime &
      Api.Common.PaginatingParams;
    /** @description: 创建/更新消息 */
    type SaveMessage = Pick<Message, 'title' | 'content' | 'status' | 'pinned'> & Partial<Api.Common.ColumnId>;
    /** @description: 消息公告 - 已读列表 */
    type MessageRead = Common.CommonRecord<{
      messageId: string; // 消息 id
      message: Message; // 消息详情
      userId: string; // 用户 id
      user: SystemManage.UserManage;
    }>;
    /** @description: 组织管理 */
    type Organization = Common.CommonRecord<{
      name: string; // 组织名称
      code: string; // 组织编码
      working_hours: number;
      overtime_multiple: number;
      parentId: string | null; // 父级 id
      description?: string; // 组织描述
      icon?: string; // 组织图标
      sort: number; // 排序
      posts?: PostManage[]; // 关联岗位
      children?: Organization[];
    }>;
    /** @description: 查询参数 */
    type OrganizationSearchParams = Partial<Pick<Organization, 'name' | 'code'>>;
    /** @description: 创建/更新组织 */
    type SaveOrganization = Omit<Organization, keyof Api.Common.ColumnFields | 'posts'> & Partial<Api.Common.ColumnId>;

    /** @description: 岗位管理 */
    type PostManage = Common.CommonRecord<{
      name: string; // 岗位名称
      parentId: string | null; // 父级 id
      orgId: string | null; // 所属组织 id
      organization: Organization; // 所属组织
      sort: number; // 排序
      description?: string; // 岗位描述
      children?: PostManage[];
    }>;
    /** @description: 查询参数 */
    type PostManageSearchParams = Partial<Pick<PostManage, 'name' | 'orgId'>> & Api.Common.SearchTime;
    /** @description: 创建/更新岗位 */
    type SavePostManage = Omit<PostManage, keyof Api.Common.ColumnFields | 'organization'> &
      Partial<Api.Common.ColumnId>;
  }
  namespace Advances {
    interface List {
      id: string;
      name: string;
      type: string;
      employeeName: string;
      employeePhone: string;
      purpose: string;
      amount: number;
      repaidAmount: number;
      status: string;
      createdAt: string;
      updatedAt: string;
    }
  }
}
