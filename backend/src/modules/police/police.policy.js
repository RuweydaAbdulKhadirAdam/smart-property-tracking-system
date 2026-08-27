export const sameDistrict=(user,district)=>user?.role==='POLICE'&&user.policeProfile?.assignedDistrict===district;
