import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


interface ServiceItem {
  id: string; category: string; name: string; price: number;
  billing: 'One-time' | 'Monthly'; summary: string;
  includes: string[]; clientNeeds: string[]; notes: string[];
}

@Component({
  selector: 'app-calculator', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './calculator.html', styleUrl: './calculator.scss',
})
export class Calculator {
  searchTerm = '';
  activeCategory = 'All Services';
  selectedIds = new Set<string>();
  detailsService: ServiceItem | null = null;
  showFilters = false;

  categories = ['All Services', 'Website Development', 'App Development', 'Backend & Database', 'Payment & E-commerce', 'Automation & Business Software', 'Hosting & Deployment', 'UI/UX & Additional'];

  services: ServiceItem[] = [
    { id: 'business-site', category: 'Website Development', name: 'Business / Landing Website', price: 5000, billing: 'One-time', summary: 'Responsive one-page business website.', includes: ['Single-page website', 'Responsive layout', 'Contact / CTA section'], clientNeeds: ['Logo and brand assets', 'Website copy and images', 'Domain access if purchased'], notes: ['Extra pages or complex features are quoted separately.'] },
    { id: 'multi-site', category: 'Website Development', name: 'Multi-page Website', price: 8000, billing: 'One-time', summary: 'Company or portfolio website with multiple standard pages.', includes: ['Multiple pages', 'Responsive design', 'Navigation and footer'], clientNeeds: ['Page list and content', 'Logo, colors and images'], notes: ['CMS and complex integrations are extra.'] },
    { id: 'customer-panel', category: 'Website Development', name: 'Customer Panel', price: 5000, billing: 'One-time', summary: 'Customer-facing interface for browsing and using your service.', includes: ['Customer UI screens', 'Responsive interface', 'Basic user flow'], clientNeeds: ['Customer journey', 'Content and brand assets'], notes: ['Backend, login and advanced workflows may be separate.'] },
    { id: 'admin-panel', category: 'Website Development', name: 'Admin Panel', price: 5000, billing: 'One-time', summary: 'Basic dashboard to manage application or business data.', includes: ['Dashboard UI', 'Basic listing and CRUD screens'], clientNeeds: ['Admin fields and workflows', 'Business rules'], notes: ['Complex permissions, reports and backend are extra.'] },
    { id: 'staff-panel', category: 'Website Development', name: 'Employee / Staff Panel', price: 4000, billing: 'One-time', summary: 'Staff-facing interface for operational workflows.', includes: ['Staff UI', 'Basic task / data views'], clientNeeds: ['Staff workflow', 'Role definitions'], notes: ['Attendance, payroll and tracking features are extra.'] },
    { id: 'login', category: 'Website Development', name: 'Login / Signup System', price: 1500, billing: 'One-time', summary: 'Basic user account and authentication flow.', includes: ['Login / signup UI', 'Validation', 'Auth provider integration'], clientNeeds: ['Login fields', 'Provider account if needed'], notes: ['OTP and social login may cost extra.'] },
    { id: 'roles', category: 'Website Development', name: 'Role & Permission System', price: 3000, billing: 'One-time', summary: 'Access controls for different user types and features.', includes: ['Role structure', 'Permission checks', 'Protected views'], clientNeeds: ['Role list', 'Permission matrix'], notes: ['Authorization must also be enforced server-side.'] },
    { id: 'listing', category: 'Website Development', name: 'Product / Service Listing', price: 2000, billing: 'One-time', summary: 'Structured listing for products, services or catalog items.', includes: ['Listing layout', 'Item cards'], clientNeeds: ['Item details, descriptions and images'], notes: ['Large catalog management is extra.'] },
    { id: 'search', category: 'Website Development', name: 'Search & Filter', price: 1500, billing: 'One-time', summary: 'Search and filter controls to help users find items.', includes: ['Search input', 'Basic filters', 'Results UI'], clientNeeds: ['Searchable fields and filter criteria'], notes: ['Advanced search infrastructure is extra.'] },
    { id: 'contact', category: 'Website Development', name: 'Contact / Enquiry Form', price: 1000, billing: 'One-time', summary: 'Form to collect enquiries or contact requests.', includes: ['Form UI', 'Validation', 'Submission flow'], clientNeeds: ['Form fields', 'Destination email / backend'], notes: ['Email provider charges may apply.'] },
    { id: 'booking', category: 'Website Development', name: 'Appointment Booking', price: 3000, billing: 'One-time', summary: 'Basic booking flow for appointments or consultations.', includes: ['Booking form', 'Date / time selection', 'Confirmation flow'], clientNeeds: ['Availability rules', 'Appointment duration'], notes: ['Calendar sync and reminders are extra.'] },
    { id: 'dashboard', category: 'Website Development', name: 'Dashboard & Analytics', price: 3000, billing: 'One-time', summary: 'Dashboard with operational metrics and summaries.', includes: ['Dashboard layout', 'KPI cards', 'Simple charts'], clientNeeds: ['Metrics definitions', 'Data source access'], notes: ['Advanced reporting is extra.'] },
    { id: 'android', category: 'App Development', name: 'Android App', price: 10000, billing: 'One-time', summary: 'Starter Android application implementation.', includes: ['App shell and core screens', 'Navigation', 'Device layout'], clientNeeds: ['App requirements', 'Google Play account if publishing'], notes: ['Scope, screen count and integrations affect price.'] },
    { id: 'ios', category: 'App Development', name: 'iOS App', price: 15000, billing: 'One-time', summary: 'Starter iOS application implementation.', includes: ['App shell and core screens', 'Navigation', 'Device layout'], clientNeeds: ['App requirements', 'Apple Developer account if publishing'], notes: ['Scope and integrations affect price.'] },
    { id: 'flutter', category: 'App Development', name: 'Cross-platform App (Flutter)', price: 12000, billing: 'One-time', summary: 'Starter cross-platform app for Android and iOS.', includes: ['Flutter app structure', 'Core screens', 'Navigation'], clientNeeds: ['App requirements and brand assets'], notes: ['Platform-specific features may cost extra.'] },
    { id: 'push', category: 'App Development', name: 'Push Notifications', price: 1500, billing: 'One-time', summary: 'Push notification setup and basic handling.', includes: ['Provider setup', 'Device token handling', 'Notification flow'], clientNeeds: ['Provider project', 'Notification use cases'], notes: ['Provider usage charges may apply.'] },
    { id: 'api', category: 'Backend & Database', name: 'Basic Backend / REST API', price: 5000, billing: 'One-time', summary: 'Starter backend and API endpoints for a defined workflow.', includes: ['API structure', 'Defined endpoints', 'Request validation'], clientNeeds: ['API requirements', 'Hosting preference'], notes: ['Complex business logic needs a separate estimate.'] },
    { id: 'advanced-backend', category: 'Backend & Database', name: 'Advanced Backend / Business Logic', price: 10000, billing: 'One-time', summary: 'Backend for involved workflows and business rules.', includes: ['Backend architecture', 'Business logic', 'API and validation layer'], clientNeeds: ['Detailed workflow', 'Business rules and access needs'], notes: ['Starting estimate; complexity can change pricing.'] },
    { id: 'database', category: 'Backend & Database', name: 'Database Setup', price: 2000, billing: 'One-time', summary: 'Database provisioning and basic application configuration.', includes: ['Database creation', 'Connection config', 'Basic schema'], clientNeeds: ['Database account', 'Data requirements'], notes: ['Provider charges are separate.'] },
    { id: 'db-design', category: 'Backend & Database', name: 'Database Design & Relations', price: 3000, billing: 'One-time', summary: 'Database schema based on data and relationships.', includes: ['Entity and field planning', 'Relationship design'], clientNeeds: ['Business entities and data rules'], notes: ['Migration and optimization are separate.'] },
    { id: 'api-integration', category: 'Backend & Database', name: 'Third-party API Integration', price: 2000, billing: 'One-time', summary: 'Connect your app to an external API or service.', includes: ['API connection', 'Response handling', 'Basic error handling'], clientNeeds: ['API documentation', 'Credentials / test access'], notes: ['Provider fees and approval are separate.'] },
    { id: 'otp', category: 'Backend & Database', name: 'OTP Authentication', price: 2000, billing: 'One-time', summary: 'Phone or email OTP authentication flow.', includes: ['OTP request and verification', 'Validation'], clientNeeds: ['SMS / email provider account', 'Sender verification'], notes: ['Message delivery charges are extra.'] },
    { id: 'email', category: 'Backend & Database', name: 'Email Integration', price: 1500, billing: 'One-time', summary: 'Automated email delivery for selected app events.', includes: ['Email provider connection', 'Basic templates and triggers'], clientNeeds: ['Email provider account', 'Sender domain / credentials'], notes: ['Provider charges are separate.'] },
    { id: 'upload', category: 'Backend & Database', name: 'File / Image Upload System', price: 2000, billing: 'One-time', summary: 'Upload and retrieve files with basic validation.', includes: ['Upload flow', 'File validation', 'Storage integration'], clientNeeds: ['Storage account', 'File type and size rules'], notes: ['Storage and bandwidth costs are extra.'] },
    { id: 'payment', category: 'Payment & E-commerce', name: 'Payment Gateway Integration', price: 2000, billing: 'One-time', summary: 'Integrate a payment provider into your checkout.', includes: ['Gateway checkout', 'Success / failure handling', 'Basic server-side verification'], clientNeeds: ['Approved merchant account (Razorpay / Cashfree etc.)', 'KYC and settlement bank account', 'API key and secret shared securely', 'Provider docs / test access'], notes: ['Transaction fees and merchant approval are separate. Never put API Secret in frontend code.'] },
    { id: 'checkout', category: 'Payment & E-commerce', name: 'Checkout & Order Placement', price: 3000, billing: 'One-time', summary: 'Checkout flow to review details and place orders.', includes: ['Checkout UI', 'Order submission', 'Confirmation state'], clientNeeds: ['Order fields and checkout rules', 'Fulfilment process'], notes: ['Payment and shipping integration are separate.'] },
    { id: 'orders', category: 'Payment & E-commerce', name: 'Order Management System', price: 4000, billing: 'One-time', summary: 'Manage order records and basic status lifecycle.', includes: ['Order listing', 'Order detail', 'Status update flow'], clientNeeds: ['Order statuses and business rules'], notes: ['Advanced fulfilment and reports are extra.'] },
    { id: 'billing', category: 'Payment & E-commerce', name: 'Invoice / Billing System', price: 3000, billing: 'One-time', summary: 'Basic billing interface and invoice generation.', includes: ['Invoice layout', 'Line items and totals', 'Print-ready view'], clientNeeds: ['Invoice format', 'Tax / billing rules'], notes: ['Accounting integrations are separate.'] },
    { id: 'cart', category: 'Payment & E-commerce', name: 'Cart & Wishlist', price: 2000, billing: 'One-time', summary: 'Cart and wishlist experience for product selection.', includes: ['Add / remove items', 'Quantity controls', 'Cart summary'], clientNeeds: ['Product data and pricing rules'], notes: ['Checkout and payment are separate.'] },
    { id: 'shipping', category: 'Payment & E-commerce', name: 'Shipping API Integration', price: 3000, billing: 'One-time', summary: 'Connect a shipping provider for shipment workflows.', includes: ['Provider API integration', 'Shipment / tracking flow'], clientNeeds: ['Shipping provider account', 'API credentials', 'Package and shipping rules'], notes: ['Courier and provider charges are separate.'] },
    { id: 'automation', category: 'Automation & Business Software', name: 'Business Automation', price: 5000, billing: 'One-time', summary: 'Automate a defined repetitive business workflow.', includes: ['Workflow mapping', 'Automation logic', 'Basic error handling'], clientNeeds: ['Current process and goal', 'Connected system access'], notes: ['Additional workflows may cost extra.'] },
    { id: 'crm', category: 'Automation & Business Software', name: 'CRM System', price: 10000, billing: 'One-time', summary: 'Starter customer relationship management system.', includes: ['Customer records', 'Basic CRM dashboard', 'Follow-up / status fields'], clientNeeds: ['Customer fields', 'Sales or service workflow'], notes: ['Advanced reports and migration are separate.'] },
    { id: 'employee', category: 'Automation & Business Software', name: 'Employee Management System', price: 5000, billing: 'One-time', summary: 'Basic employee records and management workflow.', includes: ['Employee listing', 'Profile / status management'], clientNeeds: ['Employee fields', 'Access roles'], notes: ['Payroll and advanced HR modules are separate.'] },
    { id: 'attendance', category: 'Automation & Business Software', name: 'Attendance System', price: 5000, billing: 'One-time', summary: 'Attendance capture and reporting workflow.', includes: ['Attendance records', 'Check-in flow', 'Basic summary'], clientNeeds: ['Attendance policy', 'Shift rules and capture method'], notes: ['Biometric hardware and external services are extra.'] },
    { id: 'inventory', category: 'Automation & Business Software', name: 'Inventory Management', price: 5000, billing: 'One-time', summary: 'Track items, stock levels and inventory movements.', includes: ['Item / stock records', 'Stock update flow', 'Inventory listing'], clientNeeds: ['Item fields and stock rules'], notes: ['Barcode hardware and multi-warehouse features are extra.'] },
    { id: 'sheets', category: 'Automation & Business Software', name: 'Excel / Google Sheets Automation', price: 2000, billing: 'One-time', summary: 'Automate data movement or updates in a spreadsheet workflow.', includes: ['Sheet / API connection', 'Trigger workflow', 'Basic error handling'], clientNeeds: ['Sheet access', 'Required columns', 'API access if applicable'], notes: ['Provider API limits may apply.'] },
    { id: 'whatsapp', category: 'Automation & Business Software', name: 'WhatsApp API Integration', price: 3000, billing: 'One-time', summary: 'Connect an approved WhatsApp Business messaging provider.', includes: ['Provider integration', 'Message trigger / template flow'], clientNeeds: ['Business account', 'Provider credentials and approval', 'Approved templates if required'], notes: ['Meta / provider message charges are extra.'] },
    { id: 'basic-hosting', category: 'Hosting & Deployment', name: 'Basic Website Hosting Setup', price: 2000, billing: 'One-time', summary: 'Configure hosting and deploy a standard website.', includes: ['Hosting config', 'Website deployment', 'Launch checks'], clientNeeds: ['Hosting account', 'Domain access'], notes: ['Hosting and domain renewals are separate.'] },
    { id: 'premium-hosting', category: 'Hosting & Deployment', name: 'Premium Backend Hosting Setup', price: 10000, billing: 'One-time', summary: 'Production-oriented backend hosting and deployment setup.', includes: ['Server / VPS configuration', 'Backend deployment', 'Environment setup', 'Database connection and basic monitoring'], clientNeeds: ['Cloud / VPS account and billing', 'Domain access if needed', 'Secrets shared securely'], notes: ['Server, database, backup and bandwidth charges recur separately. ₹10,000 is setup, not lifetime hosting.'] },
    { id: 'firebase', category: 'Hosting & Deployment', name: 'Firebase Setup & Configuration', price: 2000, billing: 'One-time', summary: 'Configure Firebase services for the agreed app scope.', includes: ['Firebase project config', 'Selected service setup', 'App connection'], clientNeeds: ['Firebase / Google account access', 'Required services'], notes: ['Usage charges may apply.'] },
    { id: 'vps', category: 'Hosting & Deployment', name: 'VPS Setup & Configuration', price: 5000, billing: 'One-time', summary: 'Configure a virtual server for application hosting.', includes: ['Server setup', 'Runtime and deployment config', 'Basic security setup'], clientNeeds: ['VPS account and billing', 'SSH / domain access'], notes: ['VPS subscription and ongoing management are separate.'] },
    { id: 'domain', category: 'Hosting & Deployment', name: 'Domain Configuration', price: 1000, billing: 'One-time', summary: 'Connect a domain to hosting or a website.', includes: ['DNS configuration', 'Domain connection checks'], clientNeeds: ['Domain registrar access'], notes: ['Domain purchase and renewal are separate.'] },
    { id: 'ssl', category: 'Hosting & Deployment', name: 'SSL & HTTPS Configuration', price: 500, billing: 'One-time', summary: 'Configure HTTPS for a supported hosting environment.', includes: ['SSL setup', 'HTTPS redirect and checks'], clientNeeds: ['Hosting and domain access'], notes: ['Hosting-specific charges may apply.'] },
    { id: 'deployment', category: 'Hosting & Deployment', name: 'Production Deployment', price: 2000, billing: 'One-time', summary: 'Deploy the agreed application build to production.', includes: ['Production build and deployment', 'Basic smoke checks'], clientNeeds: ['Hosting access', 'Approved build and credentials'], notes: ['Migration and multiple environments are extra.'] },
    { id: 'cicd', category: 'Hosting & Deployment', name: 'CI/CD Pipeline Setup', price: 3000, billing: 'One-time', summary: 'Automate a basic build and deployment pipeline.', includes: ['Repository pipeline config', 'Build automation', 'Deployment workflow'], clientNeeds: ['Git repository access', 'Hosting credentials'], notes: ['Runner and cloud usage costs are separate.'] },
    { id: 'uiux', category: 'UI/UX & Additional', name: 'UI/UX Design', price: 3000, billing: 'One-time', summary: 'Design agreed screens and user journey before development.', includes: ['Basic wireframes / visual design', 'Screen flow'], clientNeeds: ['Brand references', 'User journey and requirements'], notes: ['Large screen counts and extra revisions may cost more.'] },
    { id: 'premium-uiux', category: 'UI/UX & Additional', name: 'Premium UI/UX Design', price: 8000, billing: 'One-time', summary: 'Detailed visual design package for a polished digital product.', includes: ['Detailed UI direction', 'Agreed screen designs', 'Reusable visual components'], clientNeeds: ['Brand assets and references', 'Requirements and user flows'], notes: ['Screen count and revisions are defined in scope.'] },
    { id: 'seo', category: 'UI/UX & Additional', name: 'SEO Basic Setup', price: 2000, billing: 'One-time', summary: 'Basic on-page SEO and technical metadata configuration.', includes: ['Metadata', 'Sitemap / indexing setup where supported', 'SEO-friendly structure checks'], clientNeeds: ['Business details and keywords', 'Website content'], notes: ['No ranking guarantees or ongoing SEO included.'] },
    { id: 'optimization', category: 'UI/UX & Additional', name: 'Website Performance Optimization', price: 3000, billing: 'One-time', summary: 'Review and improve performance for the agreed website scope.', includes: ['Basic performance audit', 'Selected optimization fixes'], clientNeeds: ['Website and hosting access'], notes: ['Results depend on hosting, content and third-party scripts.'] },
    { id: 'security', category: 'UI/UX & Additional', name: 'Security Hardening', price: 5000, billing: 'One-time', summary: 'Baseline security improvements for the agreed application.', includes: ['Basic security review', 'Selected hardening fixes'], clientNeeds: ['Application and hosting access', 'Environment details'], notes: ['Not a formal penetration test or security certification.'] },
    { id: 'maintenance', category: 'UI/UX & Additional', name: 'Maintenance Package', price: 3000, billing: 'Monthly', summary: 'Starter monthly maintenance for an existing application.', includes: ['Basic health checks', 'Small fixes within scope', 'Routine support'], clientNeeds: ['Application access', 'Issue reporting contact'], notes: ['New features and major fixes are excluded.'] }
  ];

  get filteredServices() {
    const q = this.searchTerm.trim().toLowerCase();
    return this.services.filter(s => (this.activeCategory === 'All Services' || s.category === this.activeCategory) && (!q || `${s.name} ${s.category} ${s.summary}`.toLowerCase().includes(q)));
  }
  get selectedServices() { return this.services.filter(s => this.selectedIds.has(s.id)); }
  get totalSelected() { return this.selectedServices.length; }
  get oneTimeTotal() { return this.selectedServices.filter(s => s.billing === 'One-time').reduce((n, s) => n + s.price, 0); }
  get monthlyTotal() { return this.selectedServices.filter(s => s.billing === 'Monthly').reduce((n, s) => n + s.price, 0); }
  isSelected(id: string) { return this.selectedIds.has(id); }
  toggleService(s: ServiceItem) { this.selectedIds.has(s.id) ? this.selectedIds.delete(s.id) : this.selectedIds.add(s.id); }
  openDetails(s: ServiceItem) { this.detailsService = s; }
  closeDetails() { this.detailsService = null; }
  clearSelection() { this.selectedIds.clear(); }
  formatPrice(n: number) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n); }

  async downloadPdf() {
    if (!this.totalSelected) {
      alert('Please select at least one service first.');
      return;
    }

    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const W = 210;
    const H = 297;
    const M = 16;

    const navy = [13, 24, 43];
    const teal = [53, 196, 190];
    const ink = [37, 48, 66];
    const muted = [105, 117, 135];
    const light = [241, 245, 249];
    const line = [221, 229, 238];

    const format = (amount: number) =>
      `INR ${amount.toLocaleString('en-IN')}`;

    let y = 0;

    // HEADER
    pdf.setFillColor(navy[0], navy[1], navy[2]);
    pdf.rect(0, 0, W, 45, 'F');

    pdf.setFillColor(teal[0], teal[1], teal[2]);
    pdf.roundedRect(M, 12, 13, 13, 3, 3, 'F');

    pdf.setTextColor(navy[0], navy[1], navy[2]);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    pdf.text('rK', M + 6.5, 20.5, { align: 'center' });

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(21);
    pdf.text('rKind Labs', M + 19, 20);

    pdf.setFontSize(8);
    pdf.setTextColor(190, 205, 222);
    pdf.text('SOFTWARE  |  APPS  |  AUTOMATION', M + 19, 27);

    pdf.setFontSize(9);
    pdf.text('PROJECT PROPOSAL', W - M, 19, { align: 'right' });

    pdf.setFontSize(8);
    pdf.text(
      new Date().toLocaleDateString('en-IN'),
      W - M,
      27,
      { align: 'right' }
    );

    // PROJECT TITLE
    y = 57;

    pdf.setTextColor(navy[0], navy[1], navy[2]);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.text('Project Proposal', M, y);

    y += 8;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(muted[0], muted[1], muted[2]);

    pdf.text(
      'A tailored digital solution designed around your business needs.',
      M,
      y
    );

    // CLIENT DETAILS
    y += 12;

    pdf.setFillColor(light[0], light[1], light[2]);
    pdf.roundedRect(M, y, W - M * 2, 27, 3, 3, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(muted[0], muted[1], muted[2]);

    pdf.text('CLIENT / COMPANY', M + 5, y + 7);
    pdf.text('PROJECT NAME', M + 5, y + 17);

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(ink[0], ink[1], ink[2]);

    pdf.text('____________________________', M + 40, y + 7);
    pdf.text('____________________________', M + 40, y + 17);

    y += 37;

    // SERVICE SCOPE
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    pdf.setTextColor(navy[0], navy[1], navy[2]);
    pdf.text('01  Project Scope & Investment', M, y);

    y += 9;

    // TABLE HEADER
    pdf.setFillColor(navy[0], navy[1], navy[2]);
    pdf.roundedRect(M, y, W - M * 2, 10, 2, 2, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(255, 255, 255);

    pdf.text('SERVICE / DELIVERABLE', M + 4, y + 6.5);
    pdf.text('BILLING', 143, y + 6.5);
    pdf.text('INVESTMENT', W - M - 4, y + 6.5, {
      align: 'right'
    });

    y += 13;

    // SERVICES
    for (const service of this.selectedServices) {
      const nameLines = pdf.splitTextToSize(service.name, 95);
      const summaryLines = pdf.splitTextToSize(service.summary, 95);

      const rowHeight =
        Math.max(15, nameLines.length * 4.5 + summaryLines.length * 3.5 + 5);

      if (y + rowHeight > 240) {
        this.addProposalFooter(pdf, W, H, M, navy, teal, muted, line);
        pdf.addPage();
        y = 20;
      }

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(ink[0], ink[1], ink[2]);

      pdf.text(nameLines, M + 4, y + 4);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.5);
      pdf.setTextColor(muted[0], muted[1], muted[2]);

      pdf.text(summaryLines, M + 4, y + 4 + nameLines.length * 4.5);

      pdf.setFontSize(8);
      pdf.text(service.billing, 143, y + 5);

      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(ink[0], ink[1], ink[2]);

      pdf.text(
        format(service.price),
        W - M - 4,
        y + 5,
        { align: 'right' }
      );

      pdf.setDrawColor(line[0], line[1], line[2]);
      pdf.line(M, y + rowHeight, W - M, y + rowHeight);

      y += rowHeight;
    }

    // TOTAL BOX
    y += 8;

    if (y + 36 > 260) {
      pdf.addPage();
      y = 20;
    }

    pdf.setFillColor(navy[0], navy[1], navy[2]);
    pdf.roundedRect(M, y, W - M * 2, 34, 3, 3, 'F');

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(190, 205, 222);

    pdf.text('ONE-TIME PROJECT ESTIMATE', M + 6, y + 10);
    pdf.text('RECURRING MONTHLY COST', M + 6, y + 23);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13);
    pdf.setTextColor(255, 255, 255);

    pdf.text(
      format(this.oneTimeTotal),
      W - M - 6,
      y + 10,
      { align: 'right' }
    );

    pdf.text(
      format(this.monthlyTotal) + ' / month',
      W - M - 6,
      y + 23,
      { align: 'right' }
    );

    y += 44;

    // PROJECT TERMS
    const sections = [
      {
        title: '02  Project Delivery',
        text: 'Estimated delivery timeline will be confirmed after final scope approval, advance payment, and receipt of required content and access.'
      },
      {
        title: '03  Client Responsibilities',
        text: 'Client will provide required content, brand assets, account access, API credentials through secure channels, approvals, and timely feedback.'
      },
      {
        title: '04  Third-party Charges & Exclusions',
        text: 'Domain, hosting, cloud usage, payment gateway transaction fees, SMS, email, WhatsApp, and other external provider charges are additional unless explicitly included in this proposal.'
      },
      {
        title: '05  Scope & Change Requests',
        text: 'This estimate is based on the selected services. Additional features, major revisions, and requirements outside the agreed scope may require a revised estimate and timeline.'
      },
      {
        title: '06  Payment Terms',
        text: 'Payment milestones and project commencement terms will be mutually agreed upon before development begins.'
      }
    ];

    for (const section of sections) {
      const textLines = pdf.splitTextToSize(
        section.text,
        W - M * 2
      );

      const sectionHeight = 7 + textLines.length * 4.2 + 6;

      if (y + sectionHeight > 265) {
        pdf.addPage();
        y = 20;
      }

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(navy[0], navy[1], navy[2]);

      pdf.text(section.title, M, y);

      y += 6;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(muted[0], muted[1], muted[2]);

      pdf.text(textLines, M, y);

      y += textLines.length * 4.2 + 7;
    }

    // ACCEPTANCE
    if (y + 45 > 265) {
      pdf.addPage();
      y = 20;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(navy[0], navy[1], navy[2]);

    pdf.text('Proposal Acceptance', M, y);

    y += 9;

    pdf.setFillColor(light[0], light[1], light[2]);
    pdf.roundedRect(M, y, (W - M * 2) / 2 - 2, 32, 2, 2, 'F');
    pdf.roundedRect(
      W / 2 + 2,
      y,
      (W - M * 2) / 2 - 2,
      32,
      2,
      2,
      'F'
    );

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(ink[0], ink[1], ink[2]);

    pdf.text('CLIENT', M + 5, y + 7);
    pdf.text('rKind Labs', W / 2 + 7, y + 7);

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(muted[0], muted[1], muted[2]);

    pdf.text('Name: ___________________', M + 5, y + 15);
    pdf.text('Signature: ______________', M + 5, y + 22);
    pdf.text('Date: ___________________', M + 5, y + 29);

    pdf.text('Authorized Signatory: ______', W / 2 + 7, y + 15);
    pdf.text('Signature: ______________', W / 2 + 7, y + 22);
    pdf.text('Date: ___________________', W / 2 + 7, y + 29);

    // FINAL FOOTERS
    this.addProposalFooter(pdf, W, H, M, navy, teal, muted, line);

    pdf.save(
      `rKind-Labs-Proposal-${new Date().toISOString().slice(0, 10)}.pdf`
    );
  }

  private addProposalFooter(
    pdf: any,
    W: number,
    H: number,
    M: number,
    navy: number[],
    teal: number[],
    muted: number[],
    line: number[]
  ) {
    const pages = pdf.getNumberOfPages();

    for (let i = 1; i <= pages; i++) {
      pdf.setPage(i);

      pdf.setDrawColor(line[0], line[1], line[2]);
      pdf.line(M, 282, W - M, 282);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(teal[0], teal[1], teal[2]);

      pdf.text('rKind Labs', M, 288);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(muted[0], muted[1], muted[2]);

      pdf.text(
        'Thoughtfully engineered. Built for business.',
        M + 25,
        288
      );

      pdf.text(
        `Page ${i} of ${pages}`,
        W - M,
        288,
        { align: 'right' }
      );
    }
  }
}
