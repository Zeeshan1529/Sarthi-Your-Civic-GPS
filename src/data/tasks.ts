export interface TaskStep {
  stepNumber: number;
  title: string;
  description: string;
  actionType: 'info' | 'external_link' | 'save_data';
  linkUrl?: string;
  appDeeplink?: string;
  placeholder?: string;
  saveKey?: string;
  tips?: string;
  vernacular?: {
    [langCode: string]: {
      title: string;
      description: string;
      tips?: string;
      placeholder?: string;
    };
  };
}

export interface DocumentChecklist {
  name: string;
  purpose: string;
  notes: string;
  isRequired: boolean;
  vernacular?: {
    [langCode: string]: {
      name: string;
      purpose: string;
      notes: string;
    };
  };
}

export interface Task {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estTime: string;
  estCost: string;
  authority: string;
  description: string;
  vernacular: {
    [langCode: string]: {
      title: string;
      category: string;
      authority: string;
      description: string;
      estTime: string;
      estCost: string;
    };
  };
  prerequisites: {
    documents: DocumentChecklist[];
    eligibility: string[];
    eligibilityVernacular?: {
      [langCode: string]: string[];
    };
  };
  steps: TaskStep[];
  followUp: {
    daysToRemind: number;
    trackingUrl: string;
    reminderMessage: string;
    reminderMessageVernacular?: {
      [langCode: string]: string;
    };
  };
}

export const tasksData: Task[] = [
  {
    id: 'apply-pan',
    title: 'Apply for a New PAN Card (Form 49A)',
    category: 'Taxes & Finance',
    difficulty: 'Easy',
    estTime: '15-20 mins (Online) + 10-15 days delivery',
    estCost: '₹107 (within India)',
    authority: 'Income Tax Department (Protean / NSDL)',
    description: 'Get your Permanent Account Number (PAN) card online, essential for bank accounts, income tax, and financial identity.',
    vernacular: {
      hi: {
        title: 'नया पैन कार्ड बनवाएं (फॉर्म 49A)',
        category: 'कर और वित्त',
        authority: 'आयकर विभाग (प्रोटीन / एनएसडीएल)',
        description: 'अपना स्थायी खाता संख्या (PAN) कार्ड ऑनलाइन प्राप्त करें, जो बैंक खातों, आयकर और वित्तीय पहचान के लिए आवश्यक है।',
        estTime: '15-20 मिनट (ऑनलाइन) + 10-15 दिन डिलीवरी',
        estCost: '₹107 (भारत के भीतर)'
      }
    },
    prerequisites: {
      documents: [
        {
          name: 'Aadhaar Card',
          purpose: 'Identity, Date of Birth, and Address Proof',
          notes: 'Ensure your phone number is linked to Aadhaar to receive OTPs.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'आधार कार्ड',
              purpose: 'पहचान, जन्म तिथि और पते का प्रमाण',
              notes: 'सुनिश्चित करें कि ओटीपी प्राप्त करने के लिए आपका फोन नंबर आधार से लिंक है।'
            }
          }
        },
        {
          name: 'Passport size Photograph',
          purpose: 'To print on physical PAN card',
          notes: 'Size: 3.5cm x 2.5cm. Only needed if choosing non-Aadhaar e-Sign route.',
          isRequired: false,
          vernacular: {
            hi: {
              name: 'पासपोर्ट आकार की तस्वीर',
              purpose: 'भौतिक पैन कार्ड पर प्रिंट करने के लिए',
              notes: 'आकार: 3.5cm x 2.5cm। केवल तभी आवश्यक है जब गैर-आधार ई-साइन मार्ग चुनते हैं।'
            }
          }
        },
        {
          name: 'Signature Scan',
          purpose: 'To print signature on card',
          notes: 'Sign with black ink on white paper, scan and crop. Only needed if choosing non-Aadhaar e-Sign route.',
          isRequired: false,
          vernacular: {
            hi: {
              name: 'हस्ताक्षर स्कैन',
              purpose: 'कार्ड पर हस्ताक्षर प्रिंट करने के लिए',
              notes: 'सफेद कागज पर काली स्याही से हस्ताक्षर करें, स्कैन करें और क्रॉप करें। केवल तभी आवश्यक है जब गैर-आधार ई-साइन मार्ग चुनते हैं।'
            }
          }
        }
      ],
      eligibility: [
        'Must be an Indian citizen',
        'Must have an active mobile number linked to Aadhaar for instant OTP authentication'
      ],
      eligibilityVernacular: {
        hi: [
          'भारतीय नागरिक होना चाहिए',
          'त्वरित ओटीपी प्रमाणीकरण के लिए आधार से लिंक एक सक्रिय मोबाइल नंबर होना चाहिए'
        ]
      }
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Choose Application Mode',
        description: 'Understand the options: Aadhaar e-KYC (fully digital, instant, no upload required) vs. e-Sign (upload photo/signature) vs. Physical documents submission.',
        actionType: 'info',
        tips: 'Aadhaar e-KYC is recommended. It takes 15 minutes, doesn\'t require uploading files, and issues an e-PAN in hours.',
        vernacular: {
          hi: {
            title: 'आवेदन मोड चुनें',
            description: 'विकल्पों को समझें: आधार ई-केवाईसी (पूरी तरह से डिजिटल, त्वरित, कोई अपलोड आवश्यक नहीं) बनाम ई-साइन (फोटो/हस्ताक्षर अपलोड करें) बनाम भौतिक दस्तावेज जमा करना।',
            tips: 'आधार ई-केवाईसी की सिफारिश की जाती है। इसमें 15 मिनट लगते हैं, फाइल अपलोड करने की आवश्यकता नहीं होती है, और कुछ ही घंटों में ई-पैन जारी हो जाता है।'
          }
        }
      },
      {
        stepNumber: 2,
        title: 'Fill Form 49A on Protean (NSDL) Portal',
        description: 'Open the Protean PAN portal. Select Application Type: "New PAN - Indian Citizen (Form 49A)" and Category: "Individual". Fill out details matching your Aadhaar card exactly.',
        actionType: 'external_link',
        linkUrl: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
        appDeeplink: 'umang://service?id=nsdl_pan',
        tips: 'Keep your Aadhaar handy. Note down the temporary token number generated in case the session expires.',
        vernacular: {
          hi: {
            title: 'प्रोटीन (NSDL) पोर्टल पर फॉर्म 49A भरें',
            description: 'प्रोटीन पैन पोर्टल खोलें। आवेदन का प्रकार चुनें: "New PAN - Indian Citizen (Form 49A)" और श्रेणी: "Individual"। अपने आधार कार्ड से बिल्कुल मेल खाते हुए विवरण भरें।',
            tips: 'अपना आधार तैयार रखें। यदि सत्र समाप्त हो जाता है तो उत्पन्न अस्थायी टोकन नंबर को नोट कर लें।'
          }
        }
      },
      {
        stepNumber: 3,
        title: 'Pay Application Fee',
        description: 'Proceed to payment options. The fee is ₹107 for a physical PAN card sent to your home, or ₹72 for a digital e-PAN only.',
        actionType: 'info',
        tips: 'Choose physical + digital card option (₹107) so you receive a hard card via speed post.',
        vernacular: {
          hi: {
            title: 'आवेदन शुल्क का भुगतान करें',
            description: 'भुगतान विकल्पों पर आगे बढ़ें। आपके घर पर भेजे जाने वाले भौतिक पैन कार्ड के लिए शुल्क ₹107 है, या केवल डिजिटल ई-पैन के लिए ₹72 है।',
            tips: 'भौतिक + डिजिटल कार्ड विकल्प (₹107) चुनें ताकि आपको स्पीड पोस्ट के माध्यम से एक हार्ड कार्ड प्राप्त हो।'
          }
        }
      },
      {
        stepNumber: 4,
        title: 'Verify via Aadhaar OTP (e-Sign)',
        description: 'Enter your Aadhaar number, accept the consent, and enter the OTP received on your Aadhaar-registered mobile number.',
        actionType: 'info',
        tips: 'Make sure your mobile phone has good reception to receive the UIDAI OTP.',
        vernacular: {
          hi: {
            title: 'आधार ओटीपी (ई-साइन) के माध्यम से सत्यापित करें',
            description: 'अपना आधार नंबर दर्ज करें, सहमति स्वीकार करें, और अपने आधार-पंजीकृत मोबाइल नंबर पर प्राप्त ओटीपी दर्ज करें।',
            tips: 'सुनिश्चित करें कि यूआईडीएआई ओटीपी प्राप्त करने के लिए आपके मोबाइल फोन में अच्छा नेटवर्क हो।'
          }
        }
      },
      {
        stepNumber: 5,
        title: 'Record Acknowledgment Number',
        description: 'Download the completed application PDF (password is your DOB in DDMMYYYY format). Note down the 15-digit Acknowledgment Number.',
        actionType: 'save_data',
        placeholder: 'Enter 15-digit Acknowledgment Number',
        saveKey: 'pan_ack_number',
        tips: 'Type your acknowledgment number here to save it locally for tracking reminders.',
        vernacular: {
          hi: {
            title: 'पावती संख्या (Acknowledgment Number) रिकॉर्ड करें',
            description: 'पूरा आवेदन पीडीएफ डाउनलोड करें (पासवर्ड डीडीएमएमवायवायवायवाय प्रारूप में आपकी जन्मतिथि है)। 15 अंकों का पावती संख्या नोट कर लें।',
            placeholder: '15 अंकों की पावती संख्या दर्ज करें',
            tips: 'ट्रैकिंग रिमाइंडर्स के लिए अपनी पावती संख्या को यहां टाइप करके सहेजें।'
          }
        }
      }
    ],
    followUp: {
      daysToRemind: 7,
      trackingUrl: 'https://tin.tin.nsdl.com/panya/StatusTrack.html',
      reminderMessage: 'Track your PAN Card status. Use your saved acknowledgment number on the Protean tracking page.',
      reminderMessageVernacular: {
        hi: 'अपने पैन कार्ड की स्थिति ट्रैक करें। प्रोटीन ट्रैकिंग पेज पर अपने सहेजे गए पावती नंबर का उपयोग करें।'
      }
    }
  },
  {
    id: 'aadhaar-address-update',
    title: 'Update Aadhaar Address Online',
    category: 'Identity & Residence',
    difficulty: 'Medium',
    estTime: '10-15 mins (Online) + 5-7 days approval',
    estCost: '₹50 (Online Portal Fee)',
    authority: 'UIDAI (Unique Identification Authority of India)',
    description: 'Update your current address on your Aadhaar card online using an address proof or a family member\'s Head of Family (HOF) consent.',
    vernacular: {
      hi: {
        title: 'आधार का पता ऑनलाइन अपडेट करें',
        category: 'पहचान और निवास',
        authority: 'यूआईडीएआई (भारतीय विशिष्ट पहचान प्राधिकरण)',
        description: 'पते के प्रमाण या परिवार के मुखिया (HOF) की सहमति का उपयोग करके ऑनलाइन अपने आधार कार्ड पर अपना वर्तमान पता अपडेट करें।',
        estTime: '10-15 मिनट (ऑनलाइन) + 5-7 दिन स्वीकृति',
        estCost: '₹50 (ऑनलाइन पोर्टल शुल्क)'
      }
    },
    prerequisites: {
      documents: [
        {
          name: 'Mobile Linked with Aadhaar',
          purpose: 'To log in via OTP and authorize updates',
          notes: 'Mandatory. If your number is not linked, you must visit an Aadhaar Seva Kendra.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'आधार से लिंक मोबाइल नंबर',
              purpose: 'ओटीपी के माध्यम से लॉगिन करने और अपडेट को अधिकृत करने के लिए',
              notes: 'अनिवार्य। यदि आपका नंबर लिंक नहीं है, तो आपको आधार सेवा केंद्र पर जाना होगा।'
            }
          }
        },
        {
          name: 'Address Proof Document',
          purpose: 'To verify new address details',
          notes: 'Acceptable documents (max 2MB PDF/JPEG): Voter ID, Passport, Bank Passbook, Electricity Bill, Rent Agreement, or HOF Consent Letter.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'पते का प्रमाण पत्र',
              purpose: 'नए पते के विवरण को सत्यापित करने के लिए',
              notes: 'स्वीकार्य दस्तावेज (अधिकतम 2MB PDF/JPEG): मतदाता पहचान पत्र, पासपोर्ट, बैंक पासबुक, बिजली बिल, किराया समझौता, या HOF सहमति पत्र।'
            }
          }
        }
      ],
      eligibility: [
        'Must have access to the Aadhaar-registered mobile number.',
        'The spelling of your name and address on the supporting document must match your request.'
      ],
      eligibilityVernacular: {
        hi: [
          'आधार-पंजीकृत मोबाइल नंबर तक पहुंच होनी चाहिए।',
          'सहायक दस्तावेज पर आपके नाम और पते की वर्तनी आपके अनुरोध से मेल खानी चाहिए।'
        ]
      }
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Login to myAadhaar Portal',
        description: 'Go to the UIDAI myAadhaar portal. Click "Login", enter your 12-digit Aadhaar number, solve the captcha, and enter the OTP received on your mobile.',
        actionType: 'external_link',
        linkUrl: 'https://myaadhaar.uidai.gov.in/',
        appDeeplink: 'maadhaar://login',
        tips: 'The login session expires in 10 minutes. Keep your phone near you.',
        vernacular: {
          hi: {
            title: 'myAadhaar पोर्टल पर लॉगिन करें',
            description: 'यूआईडीएआई myAadhaar पोर्टल पर जाएं। "Login" पर क्लिक करें, अपना 12-अंकीय आधार नंबर दर्ज करें, कैप्चा हल करें, और अपने मोबाइल पर प्राप्त ओटीपी दर्ज करें।',
            tips: 'लॉगिन सत्र 10 मिनट में समाप्त हो जाता है। अपना फोन अपने पास रखें।'
          }
        }
      },
      {
        stepNumber: 2,
        title: 'Select "Address Update"',
        description: 'On the dashboard, click "Address Update" and choose "Update Aadhaar Online". Read the instructions carefully and click "Proceed to Update Aadhaar".',
        actionType: 'info',
        vernacular: {
          hi: {
            title: '"Address Update" चुनें',
            description: 'डैशबोर्ड पर, "Address Update" पर क्लिक करें और "Update Aadhaar Online" चुनें। निर्देशों को ध्यान से पढ़ें और "Proceed to Update Aadhaar" पर क्लिक करें।'
          }
        }
      },
      {
        stepNumber: 3,
        title: 'Enter Details & Upload Document',
        description: 'Fill in the Care Of (C/O) name, House/Building number, Street, Landmark, PIN Code, and Area details. Select your Document Type and upload a clear PDF/image of your proof.',
        actionType: 'info',
        tips: 'Ensure the uploaded image/PDF is less than 2MB and legible. Text must match exactly what you typed.',
        vernacular: {
          hi: {
            title: 'विवरण दर्ज करें और दस्तावेज़ अपलोड करें',
            description: 'केयर ऑफ (C/O) नाम, मकान/भवन संख्या, सड़क, लैंडमार्क, पिन कोड और क्षेत्र का विवरण भरें। अपने दस्तावेज़ का प्रकार चुनें और अपने प्रमाण की एक स्पष्ट पीडीएफ/छवि अपलोड करें।',
            tips: 'सुनिश्चित करें कि अपलोड की गई छवि/पीडीएफ 2MB से कम और सुपाठ्य है। पाठ बिल्कुल वही होना चाहिए जो आपने टाइप किया है।'
          }
        }
      },
      {
        stepNumber: 4,
        title: 'Pay Portal Fee (₹50)',
        description: 'Review the details in the preview. Agree to terms, click payment, and pay ₹50 via Credit/Debit card, UPI, or Net Banking.',
        actionType: 'info',
        tips: 'Do not click back or refresh while the payment is processing.',
        vernacular: {
          hi: {
            title: 'पोर्टल शुल्क का भुगतान करें (₹50)',
            description: 'पूर्वावलोकन में विवरण की समीक्षा करें। शर्तों से सहमत हों, भुगतान पर क्लिक करें, और क्रेडिट/डेबिट कार्ड, यूपीआई या नेट बैंकिंग के माध्यम से ₹50 का भुगतान करें।',
            tips: 'भुगतान संसाधित होने के दौरान बैक न दबाएं या रिफ्रेश न करें।'
          }
        }
      },
      {
        stepNumber: 5,
        title: 'Save URN for Status Tracking',
        description: 'Download the Acknowledgment Slip. Note the 14-digit Update Request Number (URN) to track progress.',
        actionType: 'save_data',
        placeholder: 'Enter 14-digit URN number',
        saveKey: 'aadhaar_urn',
        tips: 'Copy the URN here to check verification status. It typically takes 3-7 days to update.',
        vernacular: {
          hi: {
            title: 'स्थिति ट्रैकिंग के लिए URN सहेजें',
            description: 'पावती पर्ची डाउनलोड करें। प्रगति को ट्रैक करने के लिए 14 अंकों का अपडेट अनुरोध नंबर (URN) नोट करें।',
            placeholder: '14 अंकों का URN नंबर दर्ज करें',
            tips: 'सत्यापन स्थिति की जांच करने के लिए URN को यहां कॉपी करें। अपडेट होने में आमतौर पर 3-7 दिन लगते हैं।'
          }
        }
      }
    ],
    followUp: {
      daysToRemind: 5,
      trackingUrl: 'https://myaadhaar.uidai.gov.in/CheckAadharStatus',
      reminderMessage: 'Check your Aadhaar update status. Go to myAadhaar check page and enter your saved URN.',
      reminderMessageVernacular: {
        hi: 'अपने आधार अपडेट की स्थिति की जांच करें। myAadhaar चेक पेज पर जाएं और अपना सहेजा गया URN दर्ज करें।'
      }
    }
  },
  {
    id: 'digilocker-setup',
    title: 'Set Up DigiLocker & Sync Documents',
    category: 'Digital Services',
    difficulty: 'Easy',
    estTime: '5 mins',
    estCost: 'Free (Govt Service)',
    authority: 'Ministry of Electronics & IT (MeitY)',
    description: 'Set up DigiLocker, India\'s official cloud document wallet. Store legally valid electronic copies of DL, RC, Marksheets, and Aadhaar.',
    vernacular: {
      hi: {
        title: 'डिजीलॉकर सेट अप करें और दस्तावेज़ सिंक करें',
        category: 'डिजिटल सेवाएं',
        authority: 'इलेक्ट्रॉनिक्स और आईटी मंत्रालय (MeitY)',
        description: 'भारत के आधिकारिक क्लाउड दस्तावेज़ वॉलेट, डिजीलॉकर को सेट अप करें। डीएल, आरसी, मार्कशीट और आधार की कानूनी रूप से वैध इलेक्ट्रॉनिक प्रतियां सहेजें।',
        estTime: '5 मिनट',
        estCost: 'निःशुल्क (सरकारी सेवा)'
      }
    },
    prerequisites: {
      documents: [
        {
          name: 'Aadhaar Card',
          purpose: 'To verify identity and activate locker',
          notes: 'Make sure your Aadhaar is linked to your current mobile number.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'आधार कार्ड',
              purpose: 'पहचान सत्यापित करने और लॉकर को सक्रिय करने के लिए',
              notes: 'सुनिश्चित करें कि आपका आधार आपके वर्तमान मोबाइल नंबर से लिंक है।'
            }
          }
        }
      ],
      eligibility: [
        'Anyone with a valid Aadhaar and linked phone number can register.'
      ],
      eligibilityVernacular: {
        hi: [
          'वैध आधार और लिंक किए गए फोन नंबर वाला कोई भी व्यक्ति पंजीकरण कर सकता है।'
        ]
      }
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Download App or Open Website',
        description: 'Download the DigiLocker app on your mobile phone or visit the official website.',
        actionType: 'external_link',
        linkUrl: 'https://www.digilocker.gov.in/',
        appDeeplink: 'digilocker://main',
        tips: 'On Android or iOS, search "DigiLocker" to download. Beware of fake apps with similar icons.',
        vernacular: {
          hi: {
            title: 'ऐप डाउनलोड करें या वेबसाइट खोलें',
            description: 'अपने मोबाइल फोन पर डिजीलॉकर ऐप डाउनलोड करें या आधिकारिक वेबसाइट पर जाएं।',
            tips: 'Android या iOS पर, डाउनलोड करने के लिए "DigiLocker" खोजें। समान दिखने वाले नकली ऐप्स से सावधान रहें।'
          }
        }
      },
      {
        stepNumber: 2,
        title: 'Register New Account',
        description: 'Click "Sign Up". Enter your Full Name (as on Aadhaar), DOB, Gender, Mobile Number, Email ID, and create a secure 6-digit security PIN.',
        actionType: 'info',
        tips: 'Choose a PIN you will remember, as it is required every time you view a document.',
        vernacular: {
          hi: {
            title: 'नया खाता पंजीकृत करें',
            description: 'नीचे "Sign Up" पर क्लिक करें। अपना पूरा नाम (आधार के अनुसार), जन्म तिथि, लिंग, मोबाइल नंबर, ईमेल आईडी दर्ज करें और एक सुरक्षित 6-अंकीय सुरक्षा पिन बनाएं।',
            tips: 'ऐसा पिन चुनें जिसे आप याद रख सकें, क्योंकि हर बार दस्तावेज़ देखने पर इसकी आवश्यकता होती है।'
          }
        }
      },
      {
        stepNumber: 3,
        title: 'Verify Aadhaar Number',
        description: 'Enter your 12-digit Aadhaar number and click Next. Type the OTP sent to your registered mobile and submit.',
        actionType: 'info',
        vernacular: {
          hi: {
            title: 'आधार नंबर सत्यापित करें',
            description: 'अपना 12-अंकीय आधार नंबर दर्ज करें और Next पर क्लिक करें। अपने पंजीकृत मोबाइल पर भेजे गए ओटीपी को दर्ज करें और सबमिट करें।'
          }
        }
      },
      {
        stepNumber: 4,
        title: 'Fetch Issued Documents',
        description: 'On your dashboard, your Aadhaar is already fetched. Click "Search Documents", search for "Driving License", "Registration of Vehicles", or "Class X Marksheet", enter details (like Roll number, License No) to fetch them instantly.',
        actionType: 'info',
        tips: 'These documents are digitally signed and legally equivalent to physical originals under the IT Act, 2000.',
        vernacular: {
          hi: {
            title: 'जारी किए गए दस्तावेज़ प्राप्त करें',
            description: 'आपके डैशबोर्ड पर, आपका आधार पहले से ही प्राप्त हो चुका है। "Search Documents" पर क्लिक करें, "Driving License", "Registration of Vehicles", या "Class X Marksheet" खोजें, और उन्हें तुरंत प्राप्त करने के लिए विवरण (जैसे रोल नंबर, लाइसेंस नंबर) दर्ज करें।',
            tips: 'ये दस्तावेज़ डिजिटल रूप से हस्ताक्षरित हैं और आईटी अधिनियम, 2000 के तहत भौतिक मूल के कानूनी रूप से समकक्ष हैं।'
          }
        }
      }
    ],
    followUp: {
      daysToRemind: 1,
      trackingUrl: 'https://www.digilocker.gov.in/',
      reminderMessage: 'Sync your Driving License and Vehicle RC in DigiLocker so you always have digital proofs handy when driving.',
      reminderMessageVernacular: {
        hi: 'डिजीलॉकर में अपना ड्राइविंग लाइसेंस और वाहन आरसी सिंक करें ताकि गाड़ी चलाते समय आपके पास हमेशा डिजिटल प्रूफ रहें।'
      }
    }
  },
  {
    id: 'apply-passport',
    title: 'Apply for fresh Indian Passport',
    category: 'Travel & Identity',
    difficulty: 'Hard',
    estTime: '30 mins (Online) + PSK appointment (2 hrs) + 15 days dispatch',
    estCost: '₹1,500 (Normal fee) / ₹3,500 (Tatkaal)',
    authority: 'Ministry of External Affairs (CPV Division)',
    description: 'Register and submit a passport application, pay online, schedule a visit to the Passport Seva Kendra (PSK), and undergo police verification.',
    vernacular: {
      hi: {
        title: 'नए भारतीय पासपोर्ट के लिए आवेदन करें',
        category: 'यात्रा और पहचान',
        authority: 'विदेश मंत्रालय (सीपीवी प्रभाग)',
        description: 'पासपोर्ट आवेदन दर्ज करें और जमा करें, ऑनलाइन भुगतान करें, पासपोर्ट सेवा केंद्र (PSK) में यात्रा निर्धारित करें, और पुलिस सत्यापन से गुजरें।',
        estTime: '30 मिनट (ऑनलाइन) + PSK अपॉइंटमेंट (2 घंटे) + 15 दिन प्रेषण',
        estCost: '₹1,500 (सामान्य शुल्क) / ₹3,500 (तत्काल)'
      }
    },
    prerequisites: {
      documents: [
        {
          name: 'Address Proof',
          purpose: 'To verify current residency',
          notes: 'Aadhaar Card, Water/Electricity bill, Bank Passbook, or Rent Agreement.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'पते का प्रमाण',
              purpose: 'वर्तमान निवास को सत्यापित करने के लिए',
              notes: 'आधार कार्ड, पानी/बिजली बिल, बैंक पासबुक, या किराया समझौता।'
            }
          }
        },
        {
          name: 'Date of Birth Proof',
          purpose: 'To verify exact date of birth',
          notes: 'Birth Certificate, PAN Card, School Leaving Certificate, or Aadhaar.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'जन्म तिथि का प्रमाण',
              purpose: 'सटीक जन्म तिथि सत्यापित करने के लिए',
              notes: 'जन्म प्रमाण पत्र, पैन कार्ड, स्कूल छोड़ने का प्रमाण पत्र, या आधार।'
            }
          }
        },
        {
          name: 'Non-ECR Proof (optional)',
          purpose: 'To bypass Emigration Check',
          notes: 'Matriculation (10th pass) Certificate or higher degree. Highly recommended.',
          isRequired: false,
          vernacular: {
            hi: {
              name: 'गैर-ईसीआर प्रमाण (Non-ECR Proof)',
              purpose: 'इमिग्रेशन चेक को बायपास करने के लिए',
              notes: 'मैट्रिक (10वीं पास) प्रमाणपत्र या उच्च डिग्री। अत्यधिक अनुशंसित।'
            }
          }
        }
      ],
      eligibility: [
        'Must be an Indian Citizen.',
        'Applicants must have clean criminal record or appropriate judicial permissions.'
      ],
      eligibilityVernacular: {
        hi: [
          'भारतीय नागरिक होना चाहिए।',
          'आवेदक का कोई आपराधिक रिकॉर्ड नहीं होना चाहिए या उचित न्यायिक अनुमति होनी चाहिए।'
        ]
      }
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Register on Passport Seva Portal',
        description: 'Go to the Passport Seva Online Portal. Click "Register Now". Select Passport Office closest to your residence, enter name, DOB, email, and set login details.',
        actionType: 'external_link',
        linkUrl: 'https://www.passportindia.gov.in/',
        appDeeplink: 'mpassport://register',
        tips: 'Create your account using a personal email you access frequently.',
        vernacular: {
          hi: {
            title: 'पासपोर्ट सेवा पोर्टल पर पंजीकरण करें',
            description: 'पासपोर्ट सेवा ऑनलाइन पोर्टल पर जाएं। "Register Now" पर क्लिक करें। अपने निवास के निकटतम पासपोर्ट कार्यालय का चयन करें, नाम, जन्म तिथि, ईमेल दर्ज करें और लॉगिन विवरण सेट करें।',
            tips: 'अक्सर उपयोग किए जाने वाले व्यक्तिगत ईमेल का उपयोग करके अपना खाता बनाएं।'
          }
        }
      },
      {
        stepNumber: 2,
        title: 'Fill Application Form Online',
        description: 'Log in with your created ID. Click "Apply for Fresh Passport/Re-issue of Passport". Select "Alternative 1" to fill the form online. Fill personal details, family details, address, and references.',
        actionType: 'info',
        tips: 'Double check spellings of names and address. This details will be printed on your passport and verified by police.',
        vernacular: {
          hi: {
            title: 'ऑनलाइन आवेदन पत्र भरें',
            description: 'अपनी बनाई गई आईडी से लॉग इन करें। "Apply for Fresh Passport/Re-issue of Passport" पर क्लिक करें। फॉर्म ऑनलाइन भरने के लिए "Alternative 1" चुनें। व्यक्तिगत विवरण, परिवार के विवरण, पता और संदर्भ भरें।',
            tips: 'नामों और पते की वर्तनी की दोबारा जांच करें। यह विवरण आपके पासपोर्ट पर मुद्रित किया जाएगा और पुलिस द्वारा सत्यापित किया जाएगा।'
          }
        }
      },
      {
        stepNumber: 3,
        title: 'Pay and Schedule Appointment',
        description: 'Go to the "View Saved/Submitted Applications" screen. Click "Pay and Schedule Appointment". Choose Online Payment and book a date at your preferred PSK/POPSK.',
        actionType: 'info',
        tips: 'The fee is ₹1,500 for normal and ₹3,500 for Tatkaal. Print the application receipt containing the appointment details.',
        vernacular: {
          hi: {
            title: 'भुगतान करें और अपॉइंटमेंट शेड्यूल करें',
            description: '"View Saved/Submitted Applications" स्क्रीन पर जाएं। "Pay and Schedule Appointment" पर क्लिक करें। ऑनलाइन भुगतान चुनें और अपने पसंदीदा PSK/POPSK पर तारीख बुक करें।',
            tips: 'सामान्य के लिए शुल्क ₹1,500 और तत्काल के लिए ₹3,500 है। अपॉइंटमेंट विवरण वाली आवेदन रसीद प्रिंट करें।'
          }
        }
      },
      {
        stepNumber: 4,
        title: 'Visit Passport Seva Kendra (PSK)',
        description: 'Visit the scheduled PSK on your appointment date. Carry all original documents + 1 set of self-attested photocopies.',
        actionType: 'info',
        tips: 'Arrive 15 minutes before the batch time. Do not carry luggage or electronic gadgets like laptops inside.',
        vernacular: {
          hi: {
            title: 'पासपोर्ट सेवा केंद्र (PSK) पर जाएं',
            description: 'अपने अपॉइंटमेंट की तारीख को निर्धारित PSK पर जाएं। सभी मूल दस्तावेज + स्व-सत्यापित फोटोकॉपी का 1 सेट साथ ले जाएं।',
            tips: 'बैच समय से 15 मिनट पहले पहुंचें। अंदर सामान या लैपटॉप जैसे इलेक्ट्रॉनिक उपकरण न ले जाएं।'
          }
        }
      },
      {
        stepNumber: 5,
        title: 'Save File Number for Police Verification & Tracking',
        description: 'At the final exit counter of PSK, you will receive an acknowledgment letter. Note down the 12-character File Number.',
        actionType: 'save_data',
        placeholder: 'Enter 12-character File Number (e.g. DL01C1029381)',
        saveKey: 'passport_file_number',
        tips: 'Save the File Number here. A local police officer will contact you within 7-10 days for address verification.',
        vernacular: {
          hi: {
            title: 'पुलिस सत्यापन और ट्रैकिंग के लिए फाइल नंबर सहेजें',
            description: 'PSK के अंतिम निकास काउंटर पर, आपको एक पावती पत्र प्राप्त होगा। 12-अक्षर फ़ाइल नंबर नोट करें।',
            placeholder: '12-वर्ण का फ़ाइल नंबर दर्ज करें (जैसे DL01C1029381)',
            tips: 'फ़ाइल नंबर यहां सहेजें। स्थानीय पुलिस अधिकारी पता सत्यापन के लिए 7-10 दिनों के भीतर आपसे संपर्क करेगा।'
          }
        }
      }
    ],
    followUp: {
      daysToRemind: 8,
      trackingUrl: 'https://track.passportindia.gov.in/',
      reminderMessage: 'Track your passport progress. Enter your saved File Number on the passport status page.',
      reminderMessageVernacular: {
        hi: 'अपने पासपोर्ट की प्रगति को ट्रैक करें। पासपोर्ट स्टेटस पेज पर अपना सहेजा गया फाइल नंबर दर्ज करें।'
      }
    }
  },
  {
    id: 'apply-voter',
    title: 'Register as a New Voter (Form 6)',
    category: 'Civic Rights',
    difficulty: 'Medium',
    estTime: '15 mins (Online) + 20-30 days processing',
    estCost: 'Free (ECI Public Service)',
    authority: 'Election Commission of India (ECI)',
    description: 'Apply for voter registration online as a new voter to get your Voter ID card and be added to the electoral roll of your constituency.',
    vernacular: {
      hi: {
        title: 'नए मतदाता के रूप में पंजीकरण करें (फॉर्म 6)',
        category: 'नागरिक अधिकार',
        authority: 'भारत निर्वाचन आयोग (ECI)',
        description: 'अपना मतदाता पहचान पत्र प्राप्त करने और अपने निर्वाचन क्षेत्र की मतदाता सूची में शामिल होने के लिए एक नए मतदाता के रूप में ऑनलाइन पंजीकरण का आवेदन करें।',
        estTime: '15 मिनट (ऑनलाइन) + 20-30 दिन प्रसंस्करण',
        estCost: 'निःशुल्क (ECI सार्वजनिक सेवा)'
      }
    },
    prerequisites: {
      documents: [
        {
          name: 'Passport size Photograph',
          purpose: 'To print on Voter Card',
          notes: 'Clear photo with white background (max 2MB JPG).',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'पासपोर्ट आकार की तस्वीर',
              purpose: 'मतदाता कार्ड पर प्रिंट करने के लिए',
              notes: 'सफेद पृष्ठभूमि के साथ स्पष्ट तस्वीर (अधिकतम 2MB JPG)।'
            }
          }
        },
        {
          name: 'Age Proof',
          purpose: 'To verify you are 18+',
          notes: 'Aadhaar, PAN, Passport, or Birth Certificate.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'आयु का प्रमाण',
              purpose: 'सत्यापित करने के लिए कि आप 18+ हैं',
              notes: 'आधार, पैन, पासपोर्ट, या जन्म प्रमाण पत्र।'
            }
          }
        },
        {
          name: 'Address Proof',
          purpose: 'To assign correct polling booth',
          notes: 'Aadhaar Card, Water/Electricity/Gas Bill, Bank Passbook, or Rent Deed.',
          isRequired: true,
          vernacular: {
            hi: {
              name: 'पते का प्रमाण',
              purpose: 'सही मतदान केंद्र आवंटित करने के लिए',
              notes: 'आधार कार्ड, पानी/बिजली/गैस बिल, बैंक पासबुक, या किराया विलेख।'
            }
          }
        }
      ],
      eligibility: [
        'Must be an Indian Citizen.',
        'Must have completed 18 years of age on the qualifying date.',
        'Must be an ordinary resident in the constituency where registration is sought.'
      ],
      eligibilityVernacular: {
        hi: [
          'भारतीय नागरिक होना चाहिए।',
          'निर्धारित तिथि को 18 वर्ष की आयु पूरी कर ली होनी चाहिए।',
          'उस निर्वाचन क्षेत्र का सामान्य निवासी होना चाहिए जहां पंजीकरण की मांग की जा रही है।'
        ]
      }
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Register/Login on ECI Portal',
        description: 'Go to the Voters\' Service Portal or download the Voter Helpline App. Click "Sign Up", verify with mobile and OTP, and log in.',
        actionType: 'external_link',
        linkUrl: 'https://voters.eci.gov.in/',
        appDeeplink: 'voterhelpline://login',
        tips: 'Keep your mobile active as all updates from the Election Commission will be sent here.',
        vernacular: {
          hi: {
            title: 'ECI पोर्टल पर पंजीकरण/लॉगिन करें',
            description: 'मतदाता सेवा पोर्टल पर जाएं या वोटर हेल्पलाइन ऐप डाउनलोड करें। "Sign Up" पर क्लिक करें, मोबाइल और ओटीपी से सत्यापित करें, और लॉग इन करें।',
            tips: 'अपने मोबाइल को सक्रिय रखें क्योंकि चुनाव आयोग के सभी अपडेट यहीं भेजे जाएंगे।'
          }
        }
      },
      {
        stepNumber: 2,
        title: 'Open Form 6',
        description: 'On the main screen, click "New registration for general electors (Form 6)". Select your language, State, District, and Parliamentary/Assembly constituency.',
        actionType: 'info',
        vernacular: {
          hi: {
            title: 'फॉर्म 6 खोलें',
            description: 'मुख्य स्क्रीन पर, "New registration for general electors (Form 6)" पर क्लिक करें। अपनी भाषा, राज्य, जिला और संसदीय/विधानसभा क्षेत्र का चयन करें।'
          }
        }
      },
      {
        stepNumber: 3,
        title: 'Fill Personal Details',
        description: 'Enter your name, spelling in vernacular language (will translate automatically, verify for accuracy), family details, contact details, and address.',
        actionType: 'info',
        tips: 'Ensure your regional language spelling is correct. Use the on-screen keyboard to correct any automated translation errors.',
        vernacular: {
          hi: {
            title: 'व्यक्तिगत विवरण भरें',
            description: 'अपना नाम, क्षेत्रीय भाषा में वर्तनी (स्वचालित रूप से अनुवादित होगी, सटीकता के लिए सत्यापित करें), पारिवारिक विवरण, संपर्क विवरण और पता दर्ज करें।',
            tips: 'सुनिश्चित करें कि आपकी क्षेत्रीय भाषा की वर्तनी सही है। किसी भी स्वचालित अनुवाद त्रुटि को ठीक करने के लिए ऑन-स्क्रीन कीबोर्ड का उपयोग करें।'
          }
        }
      },
      {
        stepNumber: 4,
        title: 'Upload Documents',
        description: 'Upload your photo, address proof document, and age proof document. Supported formats are JPG/JPEG/PDF (max 2MB).',
        actionType: 'info',
        tips: 'Ensure documents are clear and cropped properly before uploading.',
        vernacular: {
          hi: {
            title: 'दस्तावेज़ अपलोड करें',
            description: 'अपनी फोटो, पते का प्रमाण पत्र और आयु का प्रमाण पत्र अपलोड करें। समर्थित प्रारूप JPG/JPEG/PDF (अधिकतम 2MB) हैं।',
            tips: 'सुनिश्चित करें कि अपलोड करने से पहले दस्तावेज़ स्पष्ट हों और ठीक से कटे (cropped) हों।'
          }
        }
      },
      {
        stepNumber: 5,
        title: 'Submit and Save Reference ID',
        description: 'Preview the form, make changes if needed, and click Submit. A Reference ID will be generated.',
        actionType: 'save_data',
        placeholder: 'Enter Reference ID (e.g. S12A0938491823)',
        saveKey: 'voter_reference_id',
        tips: 'Save the reference ID here to track when the BLO (Booth Level Officer) visits your address for verification.',
        vernacular: {
          hi: {
            title: 'सबमिट करें और संदर्भ आईडी (Reference ID) सहेजें',
            description: 'फॉर्म का पूर्वावलोकन करें, यदि आवश्यक हो तो बदलाव करें, और सबमिट पर क्लिक करें। एक संदर्भ आईडी जनरेट होगी।',
            placeholder: 'संदर्भ आईडी दर्ज करें (जैसे S12A0938491823)',
            tips: 'सत्यापन के लिए आपके पते पर बीएलओ (बूथ स्तर के अधिकारी) के दौरे को ट्रैक करने के लिए संदर्भ आईडी को यहां सहेजें।'
          }
        }
      }
    ],
    followUp: {
      daysToRemind: 10,
      trackingUrl: 'https://voters.eci.gov.in/home/track',
      reminderMessage: 'Check your Voter registration status using your saved Reference ID to see if the Field Verification is complete.',
      reminderMessageVernacular: {
        hi: 'यह देखने के लिए कि क्या फील्ड सत्यापन पूरा हो गया है, अपनी सहेजी गई संदर्भ आईडी का उपयोग करके अपने मतदाता पंजीकरण की स्थिति की जांच करें।'
      }
    }
  }
];
