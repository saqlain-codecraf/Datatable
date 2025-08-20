

export const selectYearOptions = (startYear: number, endYear: number): { label: string; value: number }[] => {
  const options = [];
  for (let year = startYear; year <= endYear; year++) {
    options.push({ label: `${year}`, value: year });
  }
  return options;
}

export const selectMonthOptions = (): { label: string; value: string }[] => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months.map((month, index) => ({
    label: month,
    value: (index + 1).toString().padStart(2, '0') // Format as "01", "02", etc.
  }));
}



export function selectDistrictOptions(): { label: string; value: string }[] {
  const districts = [
    // Punjab (41+ districts including Mandi Bahauddin) :contentReference[oaicite:1]{index=1}
    'Attock', 'Bahawalnagar', 'Bahawalpur', 'Bhakkar', 'Chakwal', 'Chiniot',
    'Dera Ghazi Khan', 'Faisalabad', 'Gujranwala', 'Gujrat', 'Hafizabad',
    'Jhang', 'Jhelum', 'Kasur', 'Khanewal', 'Khushab', 'Kot Addu', 'Lahore',
    'Layyah', 'Lodhran', 'Mandi Bahauddin', // ✅ added
    'Mianwali', 'Murree', 'Multan', 'Muzaffargarh', 'Narowal',
    'Nankana Sahib', 'Okara', 'Pakpattan', 'Rahim Yar Khan', 'Rajanpur',
    'Rawalpindi', 'Sahiwal', 'Sargodha', 'Sheikhupura', 'Sialkot',
    'Toba Tek Singh', 'Vehari', 'Wazirabad', 'Talagang', 'Taunsa', 'Jampur',

    // Sindh :contentReference[oaicite:2]{index=2}
    'Badin', 'Dadu', 'Ghotki', 'Hyderabad', 'Jacobabad', 'Jamshoro',
    'Matiari', 'Mirpurkhas', 'Naushahro Feroze', 'Shaheed Benazirabad',
    'Kamber Shahdadkot', 'Nawabshah', 'Sanghar', 'Shikarpur', 'Sukkur',
    'Tando Allahyar', 'Tando Muhammad Khan', 'Tharparkar', 'Thatta',
    'Umerkot', 'Karachi Central', 'Karachi East', 'Karachi South',
    'Karachi West', 'Korangi', 'Malir', 'Sujawal', 'Qambar Shahdadkot',

    // Khyber Pakhtunkhwa :contentReference[oaicite:3]{index=3}
    'Abbottabad', 'Bannu', 'Batagram', 'Buner', 'Charsadda', 'Chitral',
    'Dera Ismail Khan', 'Hangu', 'Haripur', 'Karak', 'Kohat', 'Kohistan',
    'Lakki Marwat', 'Lower Dir', 'Malakand', 'Mansehra', 'Mardan', 'Nowshera',
    'Peshawar', 'Shangla', 'Swabi', 'Swat', 'Tank', 'Upper Dir',
    'Upper Kohistan', 'Torghar', 'Lower Chitral',

    // Balochistan :contentReference[oaicite:4]{index=4}
    'Awaran', 'Barkhan', 'Bolan', 'Chagai', 'Dera Bugti', 'Gwadar', 'Harnai',
    'Jafarabad', 'Jhal Magsi', 'Kalat', 'Kech', 'Kharan', 'Khuzdar',
    'Killa Abdullah', 'Killa Saifullah', 'Lasbela', 'Loralai', 'Mastung',
    'Musakhel', 'Naseerabad', 'Nushki', 'Panjgur', 'Pishin', 'Qilla Abdullah',
    'Qilla Saifullah', 'Quetta', 'Sherani', 'Sibi', 'Washuk', 'Zhob',
    'Ziarat', 'Kachhi',

    // Islamabad & ICT
    'Islamabad',

    // Azad Jammu & Kashmir :contentReference[oaicite:5]{index=5}
    'Bhimber', 'Bagh', 'Kotli', 'Muzaffarabad', 'Mirpur', 'Neelum', 'Poonch',
    'Sudhnati',

    // Gilgit‑Baltistan :contentReference[oaicite:6]{index=6}
    'Astore', 'Diamer', 'Ghanche', 'Ghizer', 'Gilgit', 'Hunza', 'Kharmang',
    'Nagar', 'Shigar', 'Skardu',

    // Former FATA (merged into KPK) :contentReference[oaicite:7]{index=7}
    'Bajaur', 'Khyber', 'Kurram', 'Mohmand', 'North Waziristan',
    'South Waziristan', 'Orakzai',
  ];

  return districts.map((name) => ({
    label: name,
    value: name
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[\s']+/g, '_'),
  }));
}




export function selectRegionOptions(): { label: string; value: string }[] {
  const regions = [
    'Punjab',
    'Sindh',
    'Khyber Pakhtunkhwa',
    'Balochistan',
    'Islamabad Capital Territory',
    'Azad Jammu & Kashmir',
    'Gilgit-Baltistan',
    'Pakistan Administered Kashmir',
    'Federally Administered Tribal Areas',
  ];

  return regions.map((name) => ({
    label: name,
    value: name
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[\s'&]+/g, '_'),
  }));
}

