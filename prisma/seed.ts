import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding OpsStack SA...')

  // ── CATEGORIES ────────────────────────────────────────────
  const categoryData = [
    {
      name: 'Accounting Software',
      slug: 'accounting',
      icon: '📊',
      color: '#2563eb',
      description: 'Manage invoices, expenses, and tax compliance. SARS-ready solutions for South African businesses of all sizes.',
    },
    {
      name: 'Payroll Software',
      slug: 'payroll',
      icon: '💰',
      color: '#16a34a',
      description: 'Automate salaries, PAYE, UIF, SDL and IRP5 compliance for South African staff.',
    },
    {
      name: 'POS Systems',
      slug: 'pos',
      icon: '🏪',
      color: '#dc2626',
      description: 'Point-of-sale systems for retail, restaurants, and service businesses in South Africa.',
    },
    {
      name: 'Booking Software',
      slug: 'booking-software',
      icon: '📅',
      color: '#7c3aed',
      description: 'Online appointment and booking management for service businesses and clinics.',
    },
    {
      name: 'CRM Software',
      slug: 'crm',
      icon: '👥',
      color: '#0891b2',
      description: 'Manage leads, customers, and sales pipelines to grow your South African business.',
    },
    {
      name: 'Job Card / Field Service',
      slug: 'job-card-software',
      icon: '🔧',
      color: '#ea580c',
      description: 'Track jobs, manage technicians, and streamline field service operations.',
    },
    {
      name: 'Website Hosting',
      slug: 'website-hosting',
      icon: '🌐',
      color: '#0284c7',
      description: 'SA-based and international web hosting for business websites.',
    },
    {
      name: 'Payment Gateways',
      slug: 'payment-gateways',
      icon: '💳',
      color: '#65a30d',
      description: 'Accept online and in-store payments in South Africa securely and reliably.',
    },
    {
      name: 'Business Fibre',
      slug: 'business-fibre',
      icon: '📡',
      color: '#d97706',
      description: 'Fast, reliable fibre internet for South African offices and businesses.',
    },
    {
      name: 'CCTV / Security Systems',
      slug: 'cctv-security',
      icon: '🔒',
      color: '#64748b',
      description: 'Camera systems, access control, and security solutions for business premises.',
    },
  ]

  console.log('Creating categories...')
  const categories: Record<string, { id: string }> = {}
  for (const [i, cat] of categoryData.entries()) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      create: { ...cat, sortOrder: i },
      update: { ...cat, sortOrder: i },
    })
    categories[cat.slug] = created
  }

  // ── INDUSTRIES ────────────────────────────────────────────
  const industryData = [
    { name: 'Bike Shops', slug: 'bike-shops', icon: '🚲', description: 'Software stacks for bicycle workshops, bike rental, and cycling retail shops in South Africa.' },
    { name: 'Auto Repair Workshops', slug: 'auto-repair', icon: '🔧', description: 'Workshop management, job cards, parts inventory and invoicing for motor repair businesses.' },
    { name: 'Electricians', slug: 'electricians', icon: '⚡', description: 'Field service management, quoting, and compliance tools for electrical contractors.' },
    { name: 'Plumbers', slug: 'plumbers', icon: '🔩', description: 'Job scheduling, invoicing, and quoting tools for plumbing businesses and contractors.' },
    { name: 'Hair Salons', slug: 'salons', icon: '✂️', description: 'Appointment booking, POS, and staff management for hair salons, barbers, and beauty businesses.' },
    { name: 'Coffee Shops & Cafes', slug: 'coffee-shops', icon: '☕', description: 'POS, inventory management, loyalty programs, and ordering systems for cafes and coffee shops.' },
    { name: 'Boutiques & Clothing Retail', slug: 'boutiques', icon: '👗', description: 'POS, stock management, and e-commerce integrations for clothing stores and boutiques.' },
    { name: 'Medical Clinics', slug: 'clinics', icon: '🏥', description: 'Practice management, billing, appointment booking, and patient records for clinics and doctors.' },
    { name: 'Logistics Companies', slug: 'logistics-companies', icon: '🚛', description: 'Fleet management, route planning, invoicing, and operations software for logistics and transport.' },
    { name: 'Solar Installers', slug: 'solar-installers', icon: '☀️', description: 'Quoting, job management, CRM and invoicing for solar panel installation businesses.' },
  ]

  console.log('Creating industries...')
  const industries: Record<string, { id: string }> = {}
  for (const [i, ind] of industryData.entries()) {
    const created = await prisma.industry.upsert({
      where: { slug: ind.slug },
      create: { ...ind, sortOrder: i },
      update: { ...ind, sortOrder: i },
    })
    industries[ind.slug] = created
  }

  // ── INDUSTRY–CATEGORY LINKS ───────────────────────────────
  const industryCategoryLinks = [
    { industry: 'bike-shops', categories: ['job-card-software', 'pos', 'accounting', 'booking-software'] },
    { industry: 'auto-repair', categories: ['job-card-software', 'accounting', 'pos', 'crm'] },
    { industry: 'electricians', categories: ['job-card-software', 'accounting', 'crm'] },
    { industry: 'plumbers', categories: ['job-card-software', 'accounting', 'crm'] },
    { industry: 'salons', categories: ['booking-software', 'pos', 'accounting'] },
    { industry: 'coffee-shops', categories: ['pos', 'accounting', 'payment-gateways'] },
    { industry: 'boutiques', categories: ['pos', 'accounting', 'payment-gateways', 'crm'] },
    { industry: 'clinics', categories: ['booking-software', 'accounting', 'crm'] },
    { industry: 'logistics-companies', categories: ['accounting', 'crm', 'job-card-software'] },
    { industry: 'solar-installers', categories: ['job-card-software', 'crm', 'accounting'] },
  ]

  for (const link of industryCategoryLinks) {
    const industryId = industries[link.industry]?.id
    if (!industryId) continue
    for (const [i, catSlug] of link.categories.entries()) {
      const categoryId = categories[catSlug]?.id
      if (!categoryId) continue
      await prisma.industryCategoryLink.upsert({
        where: { industryId_categoryId: { industryId, categoryId } },
        create: { industryId, categoryId, sortOrder: i },
        update: { sortOrder: i },
      })
    }
  }

  // ── CITIES ────────────────────────────────────────────────
  const cityData = [
    { name: 'Cape Town', slug: 'cape-town', province: 'Western Cape', population: 4600000 },
    { name: 'Johannesburg', slug: 'johannesburg', province: 'Gauteng', population: 5600000 },
    { name: 'Durban', slug: 'durban', province: 'KwaZulu-Natal', population: 3700000 },
    { name: 'Pretoria', slug: 'pretoria', province: 'Gauteng', population: 2900000 },
    { name: 'Port Elizabeth', slug: 'port-elizabeth', province: 'Eastern Cape', population: 1200000 },
    { name: 'Bloemfontein', slug: 'bloemfontein', province: 'Free State', population: 750000 },
    { name: 'East London', slug: 'east-london', province: 'Eastern Cape', population: 500000 },
    { name: 'Nelspruit', slug: 'nelspruit', province: 'Mpumalanga', population: 370000 },
    { name: 'Polokwane', slug: 'polokwane', province: 'Limpopo', population: 130000 },
    { name: 'George', slug: 'george', province: 'Western Cape', population: 200000 },
  ]

  console.log('Creating cities...')
  const cities: Record<string, { id: string }> = {}
  for (const city of cityData) {
    const created = await prisma.city.upsert({
      where: { slug: city.slug },
      create: city,
      update: city,
    })
    cities[city.slug] = created
  }

  // ── FEATURES ──────────────────────────────────────────────
  const featureData = [
    { name: 'Invoicing', slug: 'invoicing', category: 'Finance' },
    { name: 'Expense Tracking', slug: 'expense-tracking', category: 'Finance' },
    { name: 'VAT / Tax Filing', slug: 'vat-tax-filing', category: 'Finance' },
    { name: 'Payroll', slug: 'payroll', category: 'HR' },
    { name: 'UIF & PAYE', slug: 'uif-paye', category: 'HR' },
    { name: 'Inventory Management', slug: 'inventory-management', category: 'Operations' },
    { name: 'Job Cards', slug: 'job-cards', category: 'Operations' },
    { name: 'Online Booking', slug: 'online-booking', category: 'Customer' },
    { name: 'Customer Database', slug: 'customer-database', category: 'Customer' },
    { name: 'WhatsApp Integration', slug: 'whatsapp-integration', category: 'Customer' },
    { name: 'Mobile App', slug: 'mobile-app', category: 'Platform' },
    { name: 'API Access', slug: 'api-access', category: 'Platform' },
    { name: 'SA Bank Integration', slug: 'sa-bank-integration', category: 'Finance' },
    { name: 'Multi-user', slug: 'multi-user', category: 'Platform' },
    { name: 'Reports & Analytics', slug: 'reports-analytics', category: 'Insights' },
  ]

  console.log('Creating features...')
  const features: Record<string, { id: string }> = {}
  for (const feat of featureData) {
    const created = await prisma.feature.upsert({
      where: { slug: feat.slug },
      create: feat,
      update: feat,
    })
    features[feat.slug] = created
  }

  // ── VENDORS ───────────────────────────────────────────────
  const vendorData = [
    {
      name: 'Xero',
      slug: 'xero',
      tagline: 'Beautiful accounting software for small businesses',
      description: 'Xero is a cloud-based accounting platform used by thousands of South African SMEs. Known for its clean interface and powerful bank reconciliation.',
      longDescription: 'Xero provides comprehensive accounting functionality for South African businesses, including VAT filing, payroll integration, and automatic bank feeds from major SA banks. It\'s particularly popular with accountants and bookkeepers due to its collaborative features.',
      websiteUrl: 'https://www.xero.com/za',
      affiliateUrl: 'https://www.xero.com/za',
      pricingModel: 'subscription',
      priceFrom: 159,
      trialDays: 30,
      rating: 4.5,
      reviewCount: 892,
      featured: true,
      verified: true,
      saHosted: false,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'accounting',
      industries: ['bike-shops', 'auto-repair', 'salons', 'boutiques', 'clinics', 'solar-installers'],
      features: ['invoicing', 'expense-tracking', 'vat-tax-filing', 'sa-bank-integration', 'mobile-app', 'api-access', 'multi-user', 'reports-analytics'],
      pros: 'Excellent bank reconciliation\nClean, intuitive interface\nStrong SA accountant network\nGood mobile app',
      cons: 'Pricing is higher than some SA alternatives\nPayroll is a paid add-on\nNo offline mode',
      pricingTiers: [
        { name: 'Starter', price: 159, userLimit: 1, highlighted: false },
        { name: 'Standard', price: 299, userLimit: 5, highlighted: true },
        { name: 'Premium', price: 599, userLimit: null, highlighted: false },
      ],
    },
    {
      name: 'Sage Business Cloud',
      slug: 'sage-business-cloud',
      tagline: 'South African accounting trusted by over 6 million businesses',
      description: 'Sage is one of the most widely-used accounting platforms in South Africa, offering strong SARS compliance and local payroll features.',
      longDescription: 'Sage Business Cloud Accounting is a homegrown South African solution with deep SARS integration, making it ideal for businesses that need reliable VAT returns and tax compliance. It offers both cloud and desktop options.',
      websiteUrl: 'https://www.sage.com/en-za',
      affiliateUrl: 'https://www.sage.com/en-za',
      pricingModel: 'subscription',
      priceFrom: 99,
      trialDays: 30,
      rating: 4.2,
      reviewCount: 1240,
      featured: true,
      verified: true,
      saHosted: true,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'accounting',
      industries: ['auto-repair', 'logistics-companies', 'boutiques', 'clinics'],
      features: ['invoicing', 'expense-tracking', 'vat-tax-filing', 'payroll', 'uif-paye', 'sa-bank-integration', 'mobile-app', 'multi-user', 'reports-analytics'],
      pros: 'Strong SARS compliance\nSA-hosted data\nBuilt-in payroll\nLocal support team',
      cons: 'Interface feels dated\nMobile app needs improvement\nCan be slow at peak times',
      pricingTiers: [
        { name: 'Accounting', price: 99, userLimit: 1, highlighted: false },
        { name: 'Accounting Plus', price: 239, userLimit: 3, highlighted: true },
        { name: 'Payroll & Accounting', price: 399, userLimit: 5, highlighted: false },
      ],
    },
    {
      name: 'QuickBooks Online',
      slug: 'quickbooks-online',
      tagline: 'The world\'s most popular accounting software',
      description: 'QuickBooks Online is widely used by South African SMEs, offering solid invoicing, expense tracking, and payroll features.',
      websiteUrl: 'https://quickbooks.intuit.com/za',
      affiliateUrl: 'https://quickbooks.intuit.com/za',
      pricingModel: 'subscription',
      priceFrom: 199,
      trialDays: 30,
      rating: 4.3,
      reviewCount: 734,
      featured: false,
      verified: true,
      saHosted: false,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'accounting',
      industries: ['salons', 'boutiques', 'coffee-shops'],
      features: ['invoicing', 'expense-tracking', 'vat-tax-filing', 'sa-bank-integration', 'mobile-app', 'reports-analytics', 'multi-user'],
      pros: 'User-friendly interface\nGood reporting\nStrong integrations\nReliable mobile app',
      cons: 'More expensive than local alternatives\nNot SA-hosted\nPayroll add-on required',
      pricingTiers: [
        { name: 'Simple Start', price: 199, userLimit: 1, highlighted: false },
        { name: 'Essentials', price: 349, userLimit: 3, highlighted: true },
        { name: 'Plus', price: 499, userLimit: 5, highlighted: false },
      ],
    },
    {
      name: 'PaySpace',
      slug: 'payspace',
      tagline: 'SA\'s leading cloud payroll and HR software',
      description: 'PaySpace is a South African-built payroll and HR platform trusted by thousands of companies. Fully SARS-compliant with direct EMP submissions.',
      websiteUrl: 'https://www.payspace.com',
      affiliateUrl: 'https://www.payspace.com',
      pricingModel: 'subscription',
      priceFrom: 249,
      trialDays: 14,
      rating: 4.4,
      reviewCount: 456,
      featured: true,
      verified: true,
      saHosted: true,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'payroll',
      industries: ['clinics', 'logistics-companies', 'auto-repair'],
      features: ['payroll', 'uif-paye', 'mobile-app', 'multi-user', 'reports-analytics', 'api-access'],
      pros: 'SA-built and hosted\nDirect SARS EMP submissions\nExcellent compliance features\nGood HR functionality',
      cons: 'Pricey for very small teams\nComplex initial setup\nReporting could be better',
      pricingTiers: [
        { name: 'Essential', price: 249, userLimit: null, highlighted: false },
        { name: 'Premier', price: 399, userLimit: null, highlighted: true },
        { name: 'Master', price: 799, userLimit: null, highlighted: false },
      ],
    },
    {
      name: 'JobCardOS',
      slug: 'jobcardos',
      tagline: 'Job card and workshop management for SA repair businesses',
      description: 'JobCardOS is a South African-built workshop management platform for bike shops, auto repair, electricians and other service businesses.',
      websiteUrl: 'https://jobcardos.com',
      affiliateUrl: 'https://jobcardos.com',
      pricingModel: 'subscription',
      priceFrom: 149,
      trialDays: 14,
      rating: 4.7,
      reviewCount: 89,
      featured: true,
      verified: true,
      saHosted: true,
      mobileApp: true,
      apiAvailable: false,
      primaryCategory: 'job-card-software',
      industries: ['bike-shops', 'auto-repair', 'electricians', 'plumbers', 'solar-installers'],
      features: ['job-cards', 'invoicing', 'customer-database', 'inventory-management', 'mobile-app', 'multi-user', 'reports-analytics', 'whatsapp-integration'],
      pros: 'Built for SA workshops\nVery affordable\nEasy WhatsApp integration\nGreat mobile experience',
      cons: 'Limited accounting features\nNo direct SARS integration\nSmaller user community',
      pricingTiers: [
        { name: 'Starter', price: 149, userLimit: 1, highlighted: false },
        { name: 'Pro', price: 299, userLimit: 3, highlighted: true },
        { name: 'Premium', price: 499, userLimit: 10, highlighted: false },
      ],
    },
    {
      name: 'Yoco',
      slug: 'yoco',
      tagline: 'SA\'s most popular card machine and POS solution',
      description: 'Yoco is South Africa\'s leading card payment and POS solution for small businesses, with portable card machines and a simple app.',
      websiteUrl: 'https://www.yoco.com',
      affiliateUrl: 'https://www.yoco.com',
      pricingModel: 'usage',
      priceFrom: 0,
      trialDays: null,
      rating: 4.5,
      reviewCount: 2134,
      featured: true,
      verified: true,
      saHosted: true,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'pos',
      industries: ['coffee-shops', 'boutiques', 'salons', 'bike-shops'],
      features: ['mobile-app', 'inventory-management', 'customer-database', 'reports-analytics'],
      pros: 'No monthly fees\nInstant payouts available\nGreat card machine hardware\nSimple SA-focused interface',
      cons: 'Transaction fees add up\nLimited inventory management\nNot suitable for complex retail',
      pricingTiers: [
        { name: 'Pay as you go', price: 0, userLimit: 1, highlighted: false },
      ],
    },
    {
      name: 'iKhokha',
      slug: 'ikhoha',
      tagline: 'Affordable card machines for South African small businesses',
      description: 'iKhokha offers affordable card payment solutions and business management tools designed specifically for South African SMEs.',
      websiteUrl: 'https://www.ikhokhа.co.za',
      affiliateUrl: 'https://www.ikhokha.co.za',
      pricingModel: 'usage',
      priceFrom: 0,
      trialDays: null,
      rating: 4.3,
      reviewCount: 987,
      featured: false,
      verified: true,
      saHosted: true,
      mobileApp: true,
      apiAvailable: false,
      primaryCategory: 'pos',
      industries: ['coffee-shops', 'boutiques', 'salons'],
      features: ['mobile-app', 'reports-analytics'],
      pros: 'Very affordable entry point\nSA-focused\nGood customer service\nSimple setup',
      cons: 'Limited POS features\nNo advanced inventory\nNot suited for complex businesses',
      pricingTiers: [
        { name: 'Pay as you go', price: 0, userLimit: 1, highlighted: false },
      ],
    },
    {
      name: 'Timely',
      slug: 'timely',
      tagline: 'Booking software loved by salons and beauty businesses',
      description: 'Timely is an online booking and salon management platform used by thousands of beauty businesses in South Africa.',
      websiteUrl: 'https://www.gettimely.com',
      affiliateUrl: 'https://www.gettimely.com',
      pricingModel: 'subscription',
      priceFrom: 299,
      trialDays: 14,
      rating: 4.6,
      reviewCount: 312,
      featured: false,
      verified: true,
      saHosted: false,
      mobileApp: true,
      apiAvailable: true,
      primaryCategory: 'booking-software',
      industries: ['salons', 'clinics'],
      features: ['online-booking', 'customer-database', 'mobile-app', 'reports-analytics', 'multi-user'],
      pros: 'Excellent booking UX\nGood client reminders via SMS\nStrong salon-specific features\nGood mobile app',
      cons: 'Pricier than some alternatives\nNot SA-hosted\nLimited accounting integration',
      pricingTiers: [
        { name: 'Build', price: 299, userLimit: 2, highlighted: false },
        { name: 'Elevate', price: 499, userLimit: 5, highlighted: true },
        { name: 'Innovate', price: 799, userLimit: null, highlighted: false },
      ],
    },
    {
      name: 'PayFast',
      slug: 'payfast',
      tagline: 'SA\'s most trusted online payment gateway',
      description: 'PayFast is South Africa\'s leading payment gateway for online businesses, supporting all major SA payment methods.',
      websiteUrl: 'https://www.payfast.co.za',
      affiliateUrl: 'https://www.payfast.co.za',
      pricingModel: 'usage',
      priceFrom: 0,
      trialDays: null,
      rating: 4.4,
      reviewCount: 1654,
      featured: true,
      verified: true,
      saHosted: true,
      mobileApp: false,
      apiAvailable: true,
      primaryCategory: 'payment-gateways',
      industries: ['boutiques', 'coffee-shops', 'clinics', 'solar-installers'],
      features: ['api-access', 'reports-analytics'],
      pros: 'Most widely supported SA gateway\nInstant EFT, cards, SnapScan\nGreat API documentation\nTrusted by SA businesses',
      cons: 'No physical card machine\nTransaction fees on free plan\nLimited reporting dashboard',
      pricingTiers: [
        { name: 'Standard', price: 0, userLimit: null, highlighted: false },
      ],
    },
    {
      name: 'Peach Payments',
      slug: 'peach-payments',
      tagline: 'Enterprise payment infrastructure for South Africa',
      description: 'Peach Payments provides flexible, API-first payment processing for South African businesses and enterprises.',
      websiteUrl: 'https://www.peachpayments.com',
      affiliateUrl: 'https://www.peachpayments.com',
      pricingModel: 'usage',
      priceFrom: 0,
      trialDays: null,
      rating: 4.2,
      reviewCount: 289,
      featured: false,
      verified: true,
      saHosted: true,
      mobileApp: false,
      apiAvailable: true,
      primaryCategory: 'payment-gateways',
      industries: ['logistics-companies', 'clinics'],
      features: ['api-access', 'reports-analytics'],
      pros: 'Excellent developer documentation\nStrong recurring billing\nSA-hosted\nEnterprise-grade reliability',
      cons: 'Complex setup for non-developers\nNo physical terminal\nLimited self-service dashboard',
      pricingTiers: [
        { name: 'Standard', price: 0, userLimit: null, highlighted: false },
      ],
    },
  ]

  console.log('Creating vendors...')
  for (const v of vendorData) {
    const vendor = await prisma.vendor.upsert({
      where: { slug: v.slug },
      create: {
        name: v.name,
        slug: v.slug,
        tagline: v.tagline,
        description: v.description,
        longDescription: v.longDescription,
        websiteUrl: v.websiteUrl,
        affiliateUrl: v.affiliateUrl,
        pricingModel: v.pricingModel,
        priceFrom: v.priceFrom,
        trialDays: v.trialDays,
        rating: v.rating,
        reviewCount: v.reviewCount,
        featured: v.featured,
        verified: v.verified,
        saHosted: v.saHosted,
        mobileApp: v.mobileApp,
        apiAvailable: v.apiAvailable,
      },
      update: {
        tagline: v.tagline,
        description: v.description,
        rating: v.rating,
        featured: v.featured,
      },
    })

    // Primary category link
    const catId = categories[v.primaryCategory]?.id
    if (catId) {
      await prisma.vendorCategory.upsert({
        where: { vendorId_categoryId: { vendorId: vendor.id, categoryId: catId } },
        create: { vendorId: vendor.id, categoryId: catId, primary: true },
        update: { primary: true },
      })
    }

    // Industry links
    for (const indSlug of v.industries) {
      const indId = industries[indSlug]?.id
      if (!indId) continue
      await prisma.vendorIndustry.upsert({
        where: { vendorId_industryId: { vendorId: vendor.id, industryId: indId } },
        create: { vendorId: vendor.id, industryId: indId },
        update: {},
      })
    }

    // Feature links
    for (const featSlug of v.features) {
      const featId = features[featSlug]?.id
      if (!featId) continue
      await prisma.vendorFeature.upsert({
        where: { vendorId_featureId: { vendorId: vendor.id, featureId: featId } },
        create: { vendorId: vendor.id, featureId: featId, available: true },
        update: {},
      })
    }

    // Pricing tiers
    for (const tier of v.pricingTiers) {
      const existing = await prisma.pricingTier.findFirst({ where: { vendorId: vendor.id, name: tier.name } })
      if (!existing) {
        await prisma.pricingTier.create({
          data: { vendorId: vendor.id, ...tier, currency: 'ZAR', period: 'month' },
        })
      }
    }

    // Content blocks
    if (v.pros) {
      await prisma.contentBlock.upsert({
        where: { id: `pros-${vendor.id}` },
        create: { id: `pros-${vendor.id}`, vendorId: vendor.id, slot: 'pros', content: v.pros },
        update: { content: v.pros },
      }).catch(() => prisma.contentBlock.create({
        data: { vendorId: vendor.id, slot: 'pros', content: v.pros },
      }).catch(() => {}))
    }
    if (v.cons) {
      await prisma.contentBlock.create({
        data: { vendorId: vendor.id, slot: 'cons', content: v.cons },
      }).catch(() => {})
    }

    // Affiliate link
    if (v.affiliateUrl) {
      await prisma.affiliateLink.create({
        data: {
          vendorId: vendor.id,
          url: v.affiliateUrl,
          label: 'Primary',
          campaign: 'organic',
          active: true,
        },
      }).catch(() => {})
    }
  }

  // ── FAQs ──────────────────────────────────────────────────
  console.log('Creating FAQs...')
  const faqData = [
    {
      categorySlug: 'accounting',
      faqs: [
        { question: 'Is accounting software VAT-compliant in South Africa?', answer: 'Yes — the main platforms like Xero, Sage, and QuickBooks all support South African VAT at 15%. They generate compliant VAT returns and invoices automatically.' },
        { question: 'Do I need accounting software if I have an accountant?', answer: 'Yes! Accounting software makes your accountant\'s job faster and cheaper. Most SA accountants work with Xero or Sage and can access your books remotely.' },
        { question: 'What\'s the cheapest accounting software for a sole trader in SA?', answer: 'Sage Business Cloud starts from R99/month and offers a strong feature set. Zoho Books has a free plan for very small businesses.' },
      ],
    },
    {
      categorySlug: 'payroll',
      faqs: [
        { question: 'What does payroll software need to handle in South Africa?', answer: 'SA payroll software must handle PAYE, UIF, SDL, IRP5 certificates, EMP201/EMP501 submissions to SARS, and the Basic Conditions of Employment Act (BCEA).' },
        { question: 'Can I submit EMP201 returns directly from payroll software?', answer: 'Yes — platforms like PaySpace and Sage Payroll support direct electronic submission to SARS via eFiling integration.' },
      ],
    },
    {
      categorySlug: 'pos',
      faqs: [
        { question: 'Does Yoco require a monthly subscription?', answer: 'No — Yoco operates on a pay-as-you-go model. You pay a transaction fee (typically 2.95%) with no monthly fee, making it ideal for low-volume businesses.' },
        { question: 'What POS works best for a South African restaurant?', answer: 'For restaurants, we recommend looking at Lightspeed, Square, or a dedicated restaurant POS. Yoco is better suited to retail and service businesses.' },
      ],
    },
  ]

  for (const { categorySlug, faqs } of faqData) {
    const categoryId = categories[categorySlug]?.id
    if (!categoryId) continue
    for (const [i, faq] of faqs.entries()) {
      await prisma.fAQ.create({
        data: { ...faq, categoryId, sortOrder: i },
      }).catch(() => {})
    }
  }

  // ── GUIDES ────────────────────────────────────────────────
  console.log('Creating guides...')
  const guideData = [
    {
      slug: 'best-accounting-software-south-africa',
      title: 'Best Accounting Software for South African Small Businesses',
      h1: 'The Best Accounting Software for SA Small Businesses in 2024',
      excerpt: 'A definitive guide to choosing accounting software for your South African business — with SARS compliance, ZAR pricing, and expert picks.',
      categorySlug: 'accounting',
      publishedAt: new Date('2024-01-15'),
      content: '<h2>Why good accounting software matters</h2><p>For South African small businesses, accounting software does more than track income and expenses — it handles VAT returns, integrates with SA banks, and keeps you SARS-compliant.</p><h2>Our top picks</h2><p>After testing every major platform available in South Africa, here are our recommendations based on business size and needs...</p>',
    },
    {
      slug: 'choose-pos-system-south-africa-restaurant',
      title: 'How to Choose a POS System for Your South African Restaurant',
      h1: 'Choosing the Best POS System for SA Restaurants',
      excerpt: 'A practical guide to selecting a point-of-sale system for cafes, restaurants, and food businesses in South Africa.',
      categorySlug: 'pos',
      publishedAt: new Date('2024-02-10'),
      content: '<h2>What to look for in a restaurant POS</h2><p>A restaurant POS in South Africa needs to handle split bills, table management, inventory, and card payments via Yoco or iKhokha...</p>',
    },
    {
      slug: 'payroll-software-sars-uif-south-africa',
      title: 'Payroll Software Compliance Guide: SARS & UIF for SA Businesses',
      h1: 'SA Payroll Software: SARS, PAYE & UIF Compliance Explained',
      excerpt: 'Everything South African business owners need to know about payroll compliance — and which software handles it best.',
      categorySlug: 'payroll',
      publishedAt: new Date('2024-03-01'),
      content: '<h2>What SA payroll compliance requires</h2><p>Every employer in South Africa must register for PAYE, UIF, and SDL if applicable. Payroll software automates the calculations and submissions...</p>',
    },
    {
      slug: 'best-crm-south-african-small-business',
      title: 'Best CRM Software for South African Small Businesses',
      excerpt: 'Compare CRM platforms with SA pricing, local support, and the features small businesses actually need.',
      categorySlug: 'crm',
      publishedAt: new Date('2024-02-28'),
      content: '<h2>Do you really need a CRM?</h2><p>If you have more than 20 clients and find yourself losing track of follow-ups, a CRM will pay for itself quickly...</p>',
    },
    {
      slug: 'job-card-software-workshop-south-africa',
      title: 'Best Job Card Software for SA Workshops',
      excerpt: 'Compare job card and workshop management tools for South African repair businesses — auto shops, bike workshops, electricians and more.',
      categorySlug: 'job-card-software',
      publishedAt: new Date('2024-03-10'),
      content: '<h2>What is job card software?</h2><p>Job card software helps workshop owners track repairs, assign jobs to technicians, generate invoices, and manage customer communications...</p>',
    },
    {
      slug: 'best-booking-software-south-africa',
      title: 'Best Online Booking Software for South African Service Businesses',
      h1: 'Top Online Booking & Scheduling Software for SA Businesses',
      excerpt: 'Compare booking and appointment scheduling platforms available in South Africa — with ZAR pricing, SMS reminders, and local payment integration.',
      categorySlug: 'booking-software',
      publishedAt: new Date('2024-03-20'),
      content: '<h2>Why online booking matters in South Africa</h2><p>Customers increasingly expect to book appointments online, even for local service businesses. A good booking system reduces no-shows, automates reminders, and frees up time you currently spend on phone calls.</p><h2>Key features to look for</h2><p>SMS reminders are essential in SA where WhatsApp and SMS are primary communication channels. Look for platforms that integrate with PayFast or Yoco so customers can prepay to reduce no-shows.</p><h2>Our top picks for 2024</h2><p>Timely is our top recommendation for salons and beauty businesses. For healthcare and clinics, consider platforms with POPIA-compliant data handling and medical history capture.</p>',
    },
    {
      slug: 'payment-gateway-comparison-south-africa',
      title: 'Best Payment Gateways for South African Businesses in 2024',
      h1: 'SA Payment Gateway Comparison: PayFast vs Peach vs Yoco and More',
      excerpt: 'A complete comparison of payment gateways available in South Africa — transaction fees, integration complexity, and which suits your business type.',
      categorySlug: 'payment-gateways',
      publishedAt: new Date('2024-04-05'),
      content: '<h2>South African payment landscape</h2><p>South Africa has a mature payments ecosystem with multiple options depending on whether you need online payments, in-person card acceptance, or both.</p><h2>PayFast</h2><p>PayFast is the most established South African payment gateway, supporting credit cards, instant EFT, SnapScan, Zapper, and Mobicred. It charges no monthly fee with transaction rates from 3.5%.</p><h2>Peach Payments</h2><p>Peach Payments offers card processing, recurring billing, and 3D Secure. Better suited to larger merchants with custom integration needs.</p><h2>Yoco</h2><p>Yoco dominates the in-person card reader market with no monthly fees and simple 2.95% transaction rates. Now also offers online payment links.</p><h2>iKhokha</h2><p>iKhokha is strong for mobile entrepreneurs and micro-merchants needing a portable card reader with competitive rates.</p>',
    },
    {
      slug: 'best-website-hosting-south-africa',
      title: 'Best Website Hosting for South African Small Businesses',
      h1: 'South African Web Hosting Guide: Speed, Support & Local Servers',
      excerpt: 'Compare website hosting options for SA businesses — local servers, ZAR pricing, load shedding resilience, and what matters most.',
      categorySlug: 'website-hosting',
      publishedAt: new Date('2024-04-15'),
      content: '<h2>Why local hosting matters in South Africa</h2><p>Hosting your website on South African servers means faster load times for local visitors and better performance during high-traffic periods. International hosting often adds 200–400ms latency for SA users.</p><h2>Load shedding considerations</h2><p>South African hosting providers like Hetzner SA and Afrihost operate from Tier III data centres with generator backup, making them resilient to load shedding in ways that a home or office server would not be.</p><h2>Shared vs VPS vs managed WordPress</h2><p>For most small businesses, shared or managed WordPress hosting at R100–R300/month is sufficient. As traffic grows, consider a VPS for more control and consistent performance.</p>',
    },
    {
      slug: 'business-fibre-comparison-south-africa',
      title: 'Business Fibre Internet Comparison for South Africa',
      h1: 'Best Business Fibre Providers in South Africa: Speed, SLA & Cost',
      excerpt: 'Compare business fibre packages from Vumatel, Openserve, Frogfoot, and ISPs — with SLAs, static IPs, and load-shedding backup options.',
      categorySlug: 'business-fibre',
      publishedAt: new Date('2024-04-22'),
      content: '<h2>Business vs residential fibre</h2><p>Business fibre typically includes a Service Level Agreement (SLA) guaranteeing uptime and response times, static IP addresses for VPNs and hosted services, and priority support. It costs more but is essential for businesses that rely on cloud software.</p><h2>Key networks in South Africa</h2><p>Vumatel covers the majority of Johannesburg and Cape Town suburban areas. Openserve (Telkom) has the widest national reach. Frogfoot and Octotel are strong in specific metros.</p><h2>Backup power for load shedding</h2><p>Consider an ONU (fibre router) battery backup or UPS to keep your connection alive during load shedding. Many ISPs sell compatible units.</p>',
    },
    {
      slug: 'cctv-security-small-business-south-africa',
      title: 'CCTV & Security Systems for South African Small Businesses',
      h1: 'Business CCTV & Security Guide for SA: What You Need to Know',
      excerpt: 'A guide to choosing CCTV, alarm systems, and security software for South African businesses — with POPIA considerations.',
      categorySlug: 'cctv-security',
      publishedAt: new Date('2024-05-01'),
      content: '<h2>Security priorities for SA small businesses</h2><p>South African businesses face elevated security risks. A layered approach — access control, CCTV, alarm systems, and armed response — is the norm in most business districts.</p><h2>POPIA and CCTV</h2><p>Under POPIA, recording customers on CCTV constitutes processing personal information. You must display visible signage indicating cameras are in use and have a documented retention policy for footage.</p><h2>Cloud vs on-premise storage</h2><p>Modern IP cameras can stream to cloud storage, removing the risk of footage being stolen along with the hardware. For businesses with load shedding exposure, solar-backed NVR systems or cloud cameras are recommended.</p>',
    },
    {
      slug: 'crm-for-electricians-south-africa',
      title: 'Best CRM and Job Management Software for South African Electricians',
      h1: 'CRM & Job Management for SA Electricians: A Practical Guide',
      excerpt: 'How South African electrical contractors can use CRM and job card software to win more quotes, track jobs, and get paid faster.',
      categorySlug: 'crm',
      publishedAt: new Date('2024-05-10'),
      content: '<h2>What electricians need from software</h2><p>Electrical contractors need to manage quotes, schedule jobs, track parts used, capture compliance certificates, and invoice — often from a mobile phone on-site.</p><h2>CRM vs job card software</h2><p>A CRM helps you manage your pipeline of leads and follow up on quotes. Job card software handles the actual job execution. Some platforms combine both.</p><h2>Must-have features</h2><p>Look for mobile-friendly interfaces, WhatsApp integration for customer updates, photo capture for before/after evidence, and integration with accounting software for seamless invoicing.</p>',
    },
    {
      slug: 'pos-system-for-coffee-shops-south-africa',
      title: 'Best POS System for South African Coffee Shops and Cafes',
      h1: 'Coffee Shop POS Guide: The Best Systems for SA Cafes',
      excerpt: 'How to choose a point-of-sale system for a South African coffee shop — from espresso bar to full-service café.',
      categorySlug: 'pos',
      publishedAt: new Date('2024-05-20'),
      content: '<h2>What makes a good café POS</h2><p>A coffee shop POS needs to handle fast-moving queues, modifier options (milk types, sizes, extra shots), and integration with a kitchen display or receipt printer. Speed at the point of sale is critical during morning rush.</p><h2>Offline capability matters in SA</h2><p>With load shedding and connectivity issues, a POS that can operate offline and sync when reconnected is a practical necessity in South Africa.</p><h2>Inventory for coffee shops</h2><p>Look for low-stock alerts for beans, milk, and supplies. Some platforms integrate with suppliers for reordering.</p>',
    },
    {
      slug: 'accounting-software-for-salons-south-africa',
      title: 'Best Accounting Software for South African Hair and Beauty Salons',
      h1: 'Salon Accounting Software in SA: Track Revenue, Tips & Staff Commissions',
      excerpt: 'Choosing accounting software for your South African salon — handling commissions, product sales, tips, and VAT registration thresholds.',
      categorySlug: 'accounting',
      publishedAt: new Date('2024-06-01'),
      content: '<h2>Salon-specific accounting challenges</h2><p>Salons have a mix of service revenue, retail product sales, staff commissions, and tips — each treated differently for tax purposes. The right accounting software handles all of these without manual workarounds.</p><h2>VAT threshold planning</h2><p>If your salon turns over more than R1 million annually, VAT registration becomes mandatory. Software like Xero or Sage Business Cloud automates VAT tracking and return preparation.</p><h2>Staff commissions</h2><p>Commission-based pay structures require payroll software that can calculate variable pay. Look for integration between your booking system and accounting platform.</p>',
    },
    {
      slug: 'payroll-for-small-business-south-africa-guide',
      title: 'Payroll for Small Business in South Africa: A Step-by-Step Guide',
      h1: 'How to Run Payroll for Your Small SA Business: From Registration to Pay Slip',
      excerpt: "A complete beginner's guide to running payroll in South Africa — PAYE registration, UIF, SDL, and choosing the right software.",
      categorySlug: 'payroll',
      publishedAt: new Date('2024-06-15'),
      content: '<h2>Step 1: Register with SARS</h2><p>Before processing your first payroll, register as an employer with SARS for PAYE (Pay As You Earn) and SDL (Skills Development Levy). You will also need to register for UIF with the Department of Employment and Labour.</p><h2>Step 2: Choose payroll software</h2><p>Manual payroll calculations are error-prone and time-consuming. Platforms like PaySpace, SimplePay, and Sage Payroll automate PAYE, UIF, and SDL calculations and generate compliant payslips and EMP201 returns.</p><h2>Step 3: Run monthly payroll</h2><p>Process payroll by the 25th to ensure EFT payments reach staff by month end. Submit your EMP201 return and payment to SARS by the 7th of the following month.</p>',
    },
    {
      slug: 'solar-installer-business-software-south-africa',
      title: 'Best Software for South African Solar Installation Businesses',
      h1: 'Solar Business Software Guide for SA Installers: CRM, Job Cards & Quoting',
      excerpt: 'How South African solar installation companies can use software to manage leads, design quotes, track installations, and handle warranties.',
      categorySlug: 'job-card-software',
      publishedAt: new Date('2024-07-01'),
      content: '<h2>The solar boom and business software</h2><p>South Africa&apos;s load shedding crisis has driven enormous demand for solar installations. Many installers are overwhelmed with leads and struggling to manage projects efficiently.</p><h2>Lead management for solar</h2><p>A CRM helps track leads from first inquiry through site assessment, proposal, installation, and warranty follow-up. The sales cycle for residential solar is typically 2–8 weeks.</p><h2>Job card management</h2><p>Installation jobs involve multiple stages: site visit, equipment procurement, installation day, grid tie-in inspection, and commissioning. Job card software tracks each stage and assigns tasks to installation crews.</p>',
    },
    {
      slug: 'booking-software-for-clinics-south-africa',
      title: 'Best Appointment Booking Software for South African Clinics',
      h1: 'Medical Clinic Booking Software in SA: POPIA-Compliant Scheduling',
      excerpt: 'How South African medical practices, physiotherapists, and allied health clinics can choose compliant appointment booking software.',
      categorySlug: 'booking-software',
      publishedAt: new Date('2024-07-10'),
      content: '<h2>POPIA compliance for healthcare booking</h2><p>Medical practices collect sensitive personal information — health data is classified as a special category under POPIA. Your booking system must have appropriate data handling agreements and access controls.</p><h2>Features for medical practices</h2><p>Look for patient history capture, recall reminders (for repeat appointments), integration with billing systems, and the ability to collect deposits or charge no-show fees.</p><h2>SMS and email reminders</h2><p>No-shows are a major revenue leak for SA clinics. Automated SMS reminders sent 24 hours before an appointment can reduce no-shows by up to 40%.</p>',
    },
    {
      slug: 'inventory-management-for-boutiques-south-africa',
      title: 'Inventory Management for South African Boutiques and Fashion Retailers',
      h1: 'Boutique Inventory Software in SA: Track Stock, Sales & Margins',
      excerpt: 'How South African clothing boutiques and independent retailers can use inventory and POS software to reduce shrinkage and improve margins.',
      categorySlug: 'pos',
      publishedAt: new Date('2024-07-20'),
      content: '<h2>Inventory challenges for SA boutiques</h2><p>Fashion retail involves complex inventory — multiple sizes, colours, and SKUs per item. Without proper tracking, you risk over-ordering slow sellers and running out of popular lines.</p><h2>POS with inventory integration</h2><p>The best solution is a POS system with built-in inventory management. Every sale automatically decrements stock, and you get real-time visibility into what is selling and what is sitting.</p><h2>Shrinkage tracking</h2><p>Regular stock takes compared against system inventory reveal shrinkage from theft or damage. Most SA boutiques should conduct a full stock count quarterly.</p>',
    },
    {
      slug: 'crm-for-plumbers-south-africa',
      title: 'CRM and Job Management Software for South African Plumbers',
      h1: 'Plumber Job Management Software in SA: Quotes, Jobs & Invoices',
      excerpt: 'How South African plumbing businesses can use software to manage emergency call-outs, recurring maintenance contracts, and invoicing.',
      categorySlug: 'crm',
      publishedAt: new Date('2024-08-01'),
      content: '<h2>Running a plumbing business in SA</h2><p>Plumbing businesses handle a mix of emergency call-outs (burst pipes, blocked drains) and planned maintenance work. Each requires different scheduling and billing approaches.</p><h2>Emergency job dispatch</h2><p>For emergency work, you need to assign the nearest available plumber quickly. Some field service platforms include map-based dispatch to minimise travel time.</p><h2>Recurring maintenance contracts</h2><p>Sectional title complexes, commercial properties, and body corporates often have recurring plumbing maintenance contracts. Job card software with recurring job templates saves significant admin time.</p>',
    },
    {
      slug: 'logistics-software-south-africa-fleet-management',
      title: 'Logistics and Fleet Management Software for South African Transport Businesses',
      h1: 'SA Logistics Software Guide: Fleet Tracking, Route Planning & Compliance',
      excerpt: 'A guide to software for South African transport and logistics businesses — fleet tracking, driver management, and cross-border compliance.',
      categorySlug: 'job-card-software',
      publishedAt: new Date('2024-08-15'),
      content: '<h2>Software needs for SA logistics</h2><p>South African logistics businesses operate in a complex environment — load shedding affects traffic signals and warehouse operations, fuel costs are volatile, and cross-border trips to SADC countries require additional documentation.</p><h2>Fleet telematics</h2><p>GPS tracking with driver behaviour monitoring (harsh braking, speeding, idling) reduces fuel consumption and accident risk. Most SA fleet management platforms integrate with fuel card providers.</p><h2>Compliance and documentation</h2><p>Cross-border transport requires carnets, permits, and driver documentation. Dedicated logistics software helps manage document expiry dates and compliance deadlines.</p>',
    },
  ]

  for (const guide of guideData) {
    const categoryId = guide.categorySlug ? categories[guide.categorySlug]?.id : undefined
    await prisma.guide.upsert({
      where: { slug: guide.slug },
      create: {
        slug: guide.slug,
        title: guide.title,
        h1: guide.h1,
        excerpt: guide.excerpt,
        content: guide.content,
        categoryId,
        published: true,
        publishedAt: guide.publishedAt,
        metaTitle: guide.title + ' | OpsStack SA',
        metaDesc: guide.excerpt,
      },
      update: {},
    })
  }

  // ── STATIC PAGES ──────────────────────────────────────────
  console.log('Creating static pages...')
  const staticPages = [
    {
      slug: 'affiliate-disclosure',
      title: 'Affiliate Disclosure',
      content: 'See /affiliate-disclosure page',
    },
    {
      slug: 'review-methodology',
      title: 'Review Methodology',
      content: 'See /review-methodology page',
    },
    {
      slug: 'editorial-policy',
      title: 'Editorial Policy',
      content: 'See /editorial-policy page',
    },
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      content: 'See /privacy-policy page',
    },
    {
      slug: 'terms',
      title: 'Terms of Use',
      content: 'See /terms page',
    },
  ]

  for (const page of staticPages) {
    await prisma.staticPage.upsert({
      where: { slug: page.slug },
      create: page,
      update: {},
    })
  }

  console.log('✅ Seed complete!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
