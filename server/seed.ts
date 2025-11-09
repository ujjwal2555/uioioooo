import { storage } from './storage';
import { format } from 'date-fns';

export async function seedDatabase() {
  try {
    // Check if users already exist
    const existingUsers = await storage.getAllUsers();
    if (existingUsers.length > 0) {
      console.log('Database already seeded, skipping...');
      return;
    }

    console.log('Seeding database...');

    // Create settings
    await storage.updateSettings({
      pfPercent: '12',
      professionalTax: 200
    });

    // Create users sequentially to ensure correct serial numbers
    const users = [];
    
    users.push(await storage.createUser({
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@workzen.com',
      password: 'SecurePass2024!',
      role: 'admin',
      department: 'Executive Management',
      mobile: '+91 98234 56701',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Board of Directors',
      location: 'Mumbai, Maharashtra',
      yearOfJoining: 2018,
      basicSalary: 125000,
      hra: 31250,
      otherEarnings: 18750,
      annualLeave: 24,
      sickLeave: 12
    }));
    
    users.push(await storage.createUser({
      name: 'Priya Sharma',
      email: 'priya.sharma@workzen.com',
      password: 'HRManager@2024',
      role: 'hr',
      department: 'Human Resources',
      mobile: '+91 99876 54320',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Rajesh Kumar',
      location: 'Bangalore, Karnataka',
      yearOfJoining: 2019,
      basicSalary: 85000,
      hra: 21250,
      otherEarnings: 13750,
      annualLeave: 21,
      sickLeave: 10
    }));
    
    users.push(await storage.createUser({
      name: 'Amit Patel',
      email: 'amit.patel@workzen.com',
      password: 'Finance#2024',
      role: 'payroll',
      department: 'Finance & Accounts',
      mobile: '+91 97654 32109',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Rajesh Kumar',
      location: 'Pune, Maharashtra',
      yearOfJoining: 2020,
      basicSalary: 78000,
      hra: 19500,
      otherEarnings: 12500,
      annualLeave: 21,
      sickLeave: 10
    }));
    
    users.push(await storage.createUser({
      name: 'Arjun Deshmukh',
      email: 'arjun.deshmukh@workzen.com',
      password: 'Developer@123',
      role: 'employee',
      department: 'Software Development',
      mobile: '+91 98123 45678',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Hyderabad, Telangana',
      yearOfJoining: 2021,
      basicSalary: 72000,
      hra: 18000,
      otherEarnings: 10000,
      annualLeave: 18,
      sickLeave: 8
    }));
    
    users.push(await storage.createUser({
      name: 'Sneha Iyer',
      email: 'sneha.iyer@workzen.com',
      password: 'Marketing@456',
      role: 'employee',
      department: 'Digital Marketing',
      mobile: '+91 96543 21087',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Chennai, Tamil Nadu',
      yearOfJoining: 2022,
      basicSalary: 65000,
      hra: 16250,
      otherEarnings: 8750,
      annualLeave: 18,
      sickLeave: 8
    }));
    
    users.push(await storage.createUser({
      name: 'Vikram Singh',
      email: 'vikram.singh@workzen.com',
      password: 'Sales@789',
      role: 'employee',
      department: 'Sales & Business Development',
      mobile: '+91 94321 87650',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Noida, Uttar Pradesh',
      yearOfJoining: 2023,
      basicSalary: 68000,
      hra: 17000,
      otherEarnings: 15000,
      annualLeave: 18,
      sickLeave: 8
    }));

    // Create sample attendance for the last 7 days (excluding today)
    // Users must manually check in for today using the Check In button
    const today = new Date();
    for (let i = 1; i < 8; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      
      for (const user of users) {
        // Add variability to check-in times (8:30 AM to 9:45 AM)
        const checkInMinutes = Math.floor(Math.random() * 75) + 510; // 510 = 8:30 AM in minutes
        const checkInHours = Math.floor(checkInMinutes / 60);
        const checkInMins = checkInMinutes % 60;
        const checkInTime = `${checkInHours.toString().padStart(2, '0')}:${checkInMins.toString().padStart(2, '0')}`;
        
        // Add variability to check-out times (5:00 PM to 7:15 PM)
        const checkOutMinutes = Math.floor(Math.random() * 135) + 1020; // 1020 = 5:00 PM in minutes
        const checkOutHours = Math.floor(checkOutMinutes / 60);
        const checkOutMins = checkOutMinutes % 60;
        const checkOutTime = `${checkOutHours.toString().padStart(2, '0')}:${checkOutMins.toString().padStart(2, '0')}`;
        
        await storage.createAttendance({
          userId: user.id,
          date: dateStr,
          inTime: checkInTime,
          outTime: checkOutTime,
          status: 'Present'
        });
      }
    }

    // Create sample leave requests with varied dates
    const currentYear = new Date().getFullYear();
    const currentMonthNum = new Date().getMonth();
    
    await storage.createLeave({
      userId: users[3].id,
      type: 'Annual',
      startDate: format(new Date(currentYear, currentMonthNum, 18), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 20), 'yyyy-MM-dd'),
      reason: 'Family vacation to Goa',
      status: 'Approved'
    });

    await storage.createLeave({
      userId: users[4].id,
      type: 'Sick',
      startDate: format(new Date(currentYear, currentMonthNum, 12), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 13), 'yyyy-MM-dd'),
      reason: 'Doctor consultation and medical tests',
      status: 'Pending'
    });
    
    await storage.createLeave({
      userId: users[5].id,
      type: 'Annual',
      startDate: format(new Date(currentYear, currentMonthNum, 25), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 27), 'yyyy-MM-dd'),
      reason: 'Personal work - wedding to attend',
      status: 'Approved'
    });

    // Create a sample payrun
    const currentMonth = format(new Date(), 'yyyy-MM');
    const settingsData = await storage.getSettings();
    const allUsers = await storage.getAllUsers();
    
    if (settingsData) {
      const items = allUsers.map(user => {
        const gross = user.basicSalary + user.hra + user.otherEarnings;
        const pf = (user.basicSalary * parseFloat(settingsData.pfPercent)) / 100;
        const deductions = pf + settingsData.professionalTax;
        const net = gross - deductions;
        
        return {
          userId: user.id,
          gross,
          deductions: Math.round(deductions),
          net: Math.round(net)
        };
      });
      
      const totalPayroll = items.reduce((sum, item) => sum + item.net, 0);
      
      await storage.createPayrun({
        month: currentMonth,
        generatedBy: users[0].id,
        totalPayroll,
        items
      });
    }

    console.log('Database seeded successfully!');
    console.log('Login credentials:');
    console.log('- Admin (Rajesh Kumar): rajesh.kumar@workzen.com / SecurePass2024!');
    console.log('- HR (Priya Sharma): priya.sharma@workzen.com / HRManager@2024');
    console.log('- Payroll (Amit Patel): amit.patel@workzen.com / Finance#2024');
    console.log('- Employee (Arjun Deshmukh): arjun.deshmukh@workzen.com / Developer@123');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}
