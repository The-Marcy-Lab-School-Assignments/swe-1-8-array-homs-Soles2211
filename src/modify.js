const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter((user) => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((acc, curr) => (acc * curr), 1)/nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
