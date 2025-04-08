const Constants = {
  MenuItems: {
    BackendAccounts: "Backend Accounts",
    Game: "Game",
  },

  Authority: {
    UserManagement: 0x01,
    GameManagement: 0x02,
    TaskManagement: 0x04,
  },

  GameStatus: {
    All: 0,
    Pending: 1,
    Online: 2,
    Removed: 3,
  },

  GameGenre: {},

  UserStatus: {
    Normal: 1,
    ResetPassword: 2,
    Ban: 3,
  },

  TaskCategory: {
    Challenge: 1,
    Daily: 2,
  },

  TaskTypes: {
    Normal: 1,
    Daily: 2,
    Every2Days: 3,
    Every3Days: 4,
    Every7Days: 5,
  },

  TaskConditions: {
    PlayRandomGame: 1,
    PlayGame: 2,
    LevelUp: 3,
    JoinTGChannel: 4,
    FollowX: 5,
    SpendDFDiamond: 6,
    BindWallet: 7,
    PlaySpecificGame: 8,
    InviteFriends: 9,
    EnterDashFun: 10,
    DailyLogin: 11,
    Recharge: 12,
    SpendTGStar: 13,
    LeaderboardRank: 14,
  },

  TaskPriority: {
    Low: 999999999
  },

  TaskRewardTypes: {
    DashFunCoin: 1, //奖励dash coin
    DashFunXP: 2, //奖励dashfun xp
    GamePoint: 3, //奖励游戏对应的积分
    Diamond: 4,  //奖励DashFun Diamond
    Ticket: 5, //奖励DashFun Ticket
  },

  DashFunGameCenter: {
    id: "-1",
    name: "DashFun",
    desc: "Game Center",
    iconUrl: "https://res.dashfun.games/icons/dashfun-icon-256.png",
    logoUrl: "https://res.dashfun.games/icons/dashfun-logo-transparent.png",
    status: 2,
  }
};

export default Constants;
