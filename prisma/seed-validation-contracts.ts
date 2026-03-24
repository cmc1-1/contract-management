import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// ─────────────────────────────────────────────────────────────
// TipTap JSON builder helpers
// ─────────────────────────────────────────────────────────────

const h1 = (text: string) => ({
  type: "heading",
  attrs: { level: 1 },
  content: [{ type: "text", text }],
});

const h2 = (text: string) => ({
  type: "heading",
  attrs: { level: 2 },
  content: [{ type: "text", text }],
});

const p = (...parts: (string | { text: string; bold?: boolean })[]) => ({
  type: "paragraph",
  content: parts.map((part) =>
    typeof part === "string"
      ? { type: "text", text: part }
      : {
          type: "text",
          text: part.text,
          ...(part.bold ? { marks: [{ type: "bold" }] } : {}),
        }
  ),
});

const bullet = (...items: string[]) => ({
  type: "bulletList",
  content: items.map((item) => ({
    type: "listItem",
    content: [{ type: "paragraph", content: [{ type: "text", text: item }] }],
  })),
});

const hr = () => ({ type: "horizontalRule" });

const doc = (...nodes: object[]) =>
  JSON.stringify({ type: "doc", content: nodes });

// ─────────────────────────────────────────────────────────────
// HTML builder helpers
// ─────────────────────────────────────────────────────────────

const toHtml = (nodes: { tag: string; text?: string; items?: string[] }[]) =>
  nodes
    .map((n) => {
      if (n.tag === "hr") return "<hr/>";
      if (n.tag === "ul")
        return `<ul>${n.items!.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      return `<${n.tag}>${n.text}</${n.tag}>`;
    })
    .join("");

// ─────────────────────────────────────────────────────────────
// Contract content definitions
// ─────────────────────────────────────────────────────────────

// ── 1. Enterprise SaaS Subscription Agreement (SALES) ────────

const salesContract1Json = doc(
  h1("Enterprise SaaS Subscription Agreement"),
  p("This Enterprise SaaS Subscription Agreement (\"Agreement\") is entered into as of April 1, 2026 (\"Effective Date\") by and between TechFlow Inc., a Delaware corporation (\"Vendor\"), and Acme Corporation, an Illinois corporation (\"Client\")."),
  hr(),
  h2("1. Definitions"),
  p("1.1 ", { text: "\"Subscription\"", bold: true }, " means Client's right to access and use the Software-as-a-Service platform described in Schedule A during the Subscription Term."),
  p("1.2 ", { text: "\"Authorized Users\"", bold: true }, " means Client's employees, contractors, and agents who are permitted to access the platform under this Agreement, up to the seat count specified in Schedule A."),
  p("1.3 ", { text: "\"Documentation\"", bold: true }, " means all user guides, API references, and technical specifications made available by Vendor."),
  p("1.4 ", { text: "\"Confidential Information\"", bold: true }, " means all non-public information disclosed by either party, whether orally or in writing, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information."),
  hr(),
  h2("2. Subscription License"),
  p("2.1 ", { text: "Grant.", bold: true }, " Subject to Client's timely payment of all fees and compliance with this Agreement, Vendor grants Client a non-exclusive, non-transferable, non-sublicensable right to access and use the platform solely for Client's internal business purposes during the Subscription Term."),
  p("2.2 ", { text: "Restrictions.", bold: true }, " Client shall not: (a) reverse engineer, decompile, or disassemble the platform; (b) resell, sublicense, or make the platform available to third parties other than Authorized Users; (c) use the platform to process data for third parties on a service-bureau basis; or (d) remove or alter any proprietary notices."),
  p("2.3 ", { text: "Authorized Users.", bold: true }, " Client is responsible for ensuring all Authorized Users comply with this Agreement. Client shall promptly notify Vendor of any unauthorized access or use."),
  hr(),
  h2("3. Fees and Payment"),
  p("3.1 ", { text: "Subscription Fee.", bold: true }, " Client shall pay Vendor an annual subscription fee of USD $180,000, payable in advance on the first day of each Subscription Year. Fees are non-refundable except as expressly stated herein."),
  p("3.2 ", { text: "Invoicing.", bold: true }, " Vendor shall issue invoices at least 30 days prior to each payment due date. Client shall pay all undisputed invoices within thirty (30) days of receipt (Net 30)."),
  p("3.3 ", { text: "Late Payment.", bold: true }, " Amounts not paid when due shall accrue interest at 1.5% per month (or the maximum permitted by law, whichever is less). Vendor may suspend access after 15 days' written notice if payment remains outstanding."),
  p("3.4 ", { text: "Taxes.", bold: true }, " All fees are exclusive of applicable taxes. Client is responsible for all sales, use, GST, VAT, or similar taxes, excluding taxes on Vendor's net income."),
  hr(),
  h2("4. Service Level Agreement"),
  p("4.1 ", { text: "Uptime Commitment.", bold: true }, " Vendor commits to 99.9% monthly uptime for the core platform, excluding scheduled maintenance windows and events beyond Vendor's reasonable control."),
  p("4.2 ", { text: "Scheduled Maintenance.", bold: true }, " Vendor will provide at least 72 hours' advance notice of scheduled maintenance exceeding 30 minutes. Maintenance will be performed during low-usage windows (Saturday 02:00–06:00 UTC)."),
  p("4.3 ", { text: "Support.", bold: true }, " Vendor shall provide:"),
  bullet(
    "Priority (P1) issues — response within 1 hour, 24×7",
    "High (P2) issues — response within 4 business hours",
    "Normal (P3) issues — response within 1 business day",
    "Low (P4) issues — response within 3 business days"
  ),
  p("4.4 ", { text: "Service Credits.", bold: true }, " If uptime falls below 99.9% in any calendar month, Client is entitled to a service credit equal to 10% of the monthly fee for each percentage point below the commitment, up to a maximum of 30% of the monthly fee."),
  hr(),
  h2("5. Intellectual Property"),
  p("5.1 ", { text: "Vendor IP.", bold: true }, " Vendor retains all right, title, and interest in the platform, underlying technology, and all improvements thereto. No rights are granted to Client except as expressly stated in this Agreement."),
  p("5.2 ", { text: "Client Data.", bold: true }, " Client retains all right, title, and interest in data uploaded to or generated by Client's use of the platform (\"Client Data\"). Vendor shall process Client Data solely to provide the services."),
  p("5.3 ", { text: "Feedback.", bold: true }, " If Client provides suggestions or feedback regarding the platform, Vendor may use such feedback without restriction or obligation to Client."),
  hr(),
  h2("6. Confidentiality"),
  p("Each party agrees to: (a) hold the other's Confidential Information in strict confidence using at least the same degree of care it uses for its own confidential information (but no less than reasonable care); (b) not disclose Confidential Information to any third party without prior written consent; and (c) use Confidential Information solely to perform obligations or exercise rights under this Agreement. This obligation survives termination for three (3) years."),
  hr(),
  h2("7. Data Security and Privacy"),
  p("7.1 ", { text: "Security.", bold: true }, " Vendor shall implement and maintain industry-standard technical and organisational security measures, including encryption at rest (AES-256) and in transit (TLS 1.2+), role-based access controls, and annual third-party security audits."),
  p("7.2 ", { text: "Data Processing.", bold: true }, " To the extent Client Data includes personal data, the parties shall execute a Data Processing Addendum (DPA) as Schedule B hereto, which governs all processing of such data."),
  p("7.3 ", { text: "Breach Notification.", bold: true }, " Vendor shall notify Client within 48 hours of becoming aware of a security breach affecting Client Data."),
  hr(),
  h2("8. Limitation of Liability"),
  p("8.1 NEITHER PARTY SHALL BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS OR DATA, EVEN IF ADVISED OF THEIR POSSIBILITY."),
  p("8.2 EACH PARTY'S TOTAL LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL FEES PAID BY CLIENT IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM."),
  p("8.3 The foregoing limitations do not apply to: (a) Client's payment obligations; (b) breach of confidentiality; (c) indemnification obligations; or (d) gross negligence or wilful misconduct."),
  hr(),
  h2("9. Term and Termination"),
  p("9.1 ", { text: "Term.", bold: true }, " This Agreement commences on the Effective Date and continues for one (1) year (\"Initial Term\"), automatically renewing for successive one-year periods unless either party provides sixty (60) days' written notice of non-renewal."),
  p("9.2 ", { text: "Termination for Cause.", bold: true }, " Either party may terminate this Agreement immediately on written notice if the other party materially breaches this Agreement and fails to cure such breach within thirty (30) days of written notice."),
  p("9.3 ", { text: "Effect of Termination.", bold: true }, " Upon termination, Client's access shall cease and Client shall return or destroy all Confidential Information. Vendor shall provide Client Data in a standard export format within 30 days of termination."),
  hr(),
  h2("10. General Provisions"),
  p("10.1 ", { text: "Governing Law.", bold: true }, " This Agreement is governed by the laws of the State of Delaware, without regard to conflict of law provisions."),
  p("10.2 ", { text: "Dispute Resolution.", bold: true }, " Any dispute shall first be escalated to each party's senior management for good-faith resolution. If unresolved within 30 days, disputes shall be submitted to binding arbitration under the AAA Commercial Arbitration Rules in Wilmington, Delaware."),
  p("10.3 ", { text: "Entire Agreement.", bold: true }, " This Agreement, together with all Schedules, constitutes the entire agreement between the parties and supersedes all prior agreements regarding the subject matter hereof."),
  p("10.4 ", { text: "Amendment.", bold: true }, " This Agreement may only be amended by a written instrument signed by authorised representatives of both parties."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above."),
  p({ text: "TechFlow Inc.", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________"),
  p({ text: "Acme Corporation", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________")
);

const salesContract1Html = `
<h1>Enterprise SaaS Subscription Agreement</h1>
<p>This Enterprise SaaS Subscription Agreement ("Agreement") is entered into as of April 1, 2026 ("Effective Date") by and between TechFlow Inc., a Delaware corporation ("Vendor"), and Acme Corporation, an Illinois corporation ("Client").</p>
<hr/>
<h2>1. Definitions</h2>
<p>1.1 <strong>"Subscription"</strong> means Client's right to access and use the Software-as-a-Service platform described in Schedule A during the Subscription Term.</p>
<p>1.2 <strong>"Authorized Users"</strong> means Client's employees, contractors, and agents who are permitted to access the platform under this Agreement, up to the seat count specified in Schedule A.</p>
<p>1.3 <strong>"Documentation"</strong> means all user guides, API references, and technical specifications made available by Vendor.</p>
<p>1.4 <strong>"Confidential Information"</strong> means all non-public information disclosed by either party, whether orally or in writing, that is designated as confidential or that reasonably should be understood to be confidential.</p>
<hr/>
<h2>2. Subscription License</h2>
<p>2.1 <strong>Grant.</strong> Subject to Client's timely payment of all fees and compliance with this Agreement, Vendor grants Client a non-exclusive, non-transferable, non-sublicensable right to access and use the platform solely for Client's internal business purposes during the Subscription Term.</p>
<p>2.2 <strong>Restrictions.</strong> Client shall not: (a) reverse engineer, decompile, or disassemble the platform; (b) resell, sublicense, or make the platform available to third parties; (c) use the platform on a service-bureau basis; or (d) remove any proprietary notices.</p>
<p>2.3 <strong>Authorized Users.</strong> Client is responsible for ensuring all Authorized Users comply with this Agreement and shall promptly notify Vendor of any unauthorized access.</p>
<hr/>
<h2>3. Fees and Payment</h2>
<p>3.1 <strong>Subscription Fee.</strong> Client shall pay an annual subscription fee of USD $180,000, payable in advance. Fees are non-refundable except as expressly stated herein.</p>
<p>3.2 <strong>Invoicing.</strong> Invoices issued 30 days prior to due date; payment due Net 30.</p>
<p>3.3 <strong>Late Payment.</strong> Overdue amounts accrue interest at 1.5% per month. Access may be suspended after 15 days' written notice.</p>
<p>3.4 <strong>Taxes.</strong> Fees exclude applicable taxes, which are Client's responsibility.</p>
<hr/>
<h2>4. Service Level Agreement</h2>
<p>4.1 <strong>Uptime Commitment.</strong> 99.9% monthly uptime for the core platform.</p>
<p>4.2 <strong>Scheduled Maintenance.</strong> 72 hours' advance notice; Saturday 02:00–06:00 UTC maintenance windows.</p>
<p>4.3 <strong>Support Tiers.</strong></p>
<ul><li>P1 (Priority): 1-hour response, 24×7</li><li>P2 (High): 4 business hours</li><li>P3 (Normal): 1 business day</li><li>P4 (Low): 3 business days</li></ul>
<p>4.4 <strong>Service Credits.</strong> 10% monthly fee credit per percentage point below SLA, up to 30%.</p>
<hr/>
<h2>5. Intellectual Property</h2>
<p>5.1 Vendor retains all IP in the platform. 5.2 Client retains all rights in Client Data. 5.3 Vendor may use feedback without restriction.</p>
<hr/>
<h2>6. Confidentiality</h2>
<p>Each party shall hold the other's Confidential Information in strict confidence and not disclose it to third parties. Obligation survives termination for three (3) years.</p>
<hr/>
<h2>7. Data Security and Privacy</h2>
<p>7.1 <strong>Security.</strong> AES-256 encryption at rest, TLS 1.2+ in transit, annual third-party audits.</p>
<p>7.2 <strong>Data Processing.</strong> Personal data governed by the Data Processing Addendum (Schedule B).</p>
<p>7.3 <strong>Breach Notification.</strong> Vendor notifies Client within 48 hours of a security breach.</p>
<hr/>
<h2>8. Limitation of Liability</h2>
<p>8.1 NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES.</p>
<p>8.2 TOTAL LIABILITY CAPPED AT FEES PAID IN THE PRECEDING 12 MONTHS.</p>
<p>8.3 Exclusions: payment obligations, confidentiality breaches, indemnification, gross negligence.</p>
<hr/>
<h2>9. Term and Termination</h2>
<p>9.1 <strong>Term.</strong> One-year initial term; auto-renews unless 60 days' notice given.</p>
<p>9.2 <strong>Termination for Cause.</strong> Either party may terminate for material breach uncured within 30 days.</p>
<p>9.3 <strong>Effect of Termination.</strong> Access ceases; Client Data exported within 30 days.</p>
<hr/>
<h2>10. General Provisions</h2>
<p>10.1 <strong>Governing Law.</strong> Delaware. 10.2 <strong>Disputes.</strong> AAA arbitration in Wilmington, DE. 10.3 <strong>Entire Agreement.</strong> This Agreement supersedes all prior agreements. 10.4 <strong>Amendment.</strong> Written instrument signed by both parties.</p>
<hr/>
<h2>Signature Block</h2>
<p>IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.</p>
<p><strong>TechFlow Inc.</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
<p><strong>Acme Corporation</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
`;

// ── 2. Professional Services & Consulting Agreement (SALES) ──

const salesContract2Json = doc(
  h1("Professional Services and Consulting Agreement"),
  p("This Professional Services and Consulting Agreement (\"Agreement\") is entered into as of May 1, 2026 (\"Effective Date\") by and between TechFlow Inc. (\"Consultant\") and Initech Solutions, an Austin, Texas corporation (\"Client\")."),
  hr(),
  h2("1. Scope of Services"),
  p("1.1 ", { text: "Statement of Work.", bold: true }, " Consultant shall perform the services described in the Statement of Work attached as Exhibit A (\"SOW\"), which is incorporated by reference. Any additional services require a written Change Order signed by both parties."),
  p("1.2 ", { text: "Standard of Performance.", bold: true }, " Consultant shall perform all services in a professional and workmanlike manner, consistent with industry standards, using personnel with the necessary skills and qualifications."),
  p("1.3 ", { text: "Client Cooperation.", bold: true }, " Client shall provide timely access to personnel, systems, and information reasonably required for Consultant to perform the services. Delays caused by Client's failure to cooperate shall extend project timelines accordingly."),
  hr(),
  h2("2. Deliverables and Acceptance"),
  p("2.1 ", { text: "Deliverables.", bold: true }, " Consultant shall deliver the work products specified in the SOW (\"Deliverables\") by the milestone dates set forth therein."),
  p("2.2 ", { text: "Acceptance.", bold: true }, " Client shall review each Deliverable within ten (10) business days of receipt and either: (a) accept it in writing; (b) provide written notice specifying deficiencies. If Client does not respond within ten business days, the Deliverable is deemed accepted."),
  p("2.3 ", { text: "Revision Rounds.", bold: true }, " Each Deliverable includes up to two (2) rounds of reasonable revisions at no additional charge. Additional revisions shall be billed at Consultant's standard hourly rate."),
  hr(),
  h2("3. Fees and Payment"),
  p("3.1 ", { text: "Project Fee.", bold: true }, " Client shall pay Consultant a total fixed fee of USD $95,000, payable in milestones as follows:"),
  bullet(
    "25% ($23,750) upon execution of this Agreement",
    "25% ($23,750) upon delivery and acceptance of Phase 1 Deliverables",
    "25% ($23,750) upon delivery and acceptance of Phase 2 Deliverables",
    "25% ($23,750) upon final project acceptance"
  ),
  p("3.2 ", { text: "Expenses.", bold: true }, " Client shall reimburse pre-approved out-of-pocket expenses (travel, accommodation, third-party tools) within 30 days of invoice, supported by receipts."),
  p("3.3 ", { text: "Payment Terms.", bold: true }, " Invoices are due Net 30. Late payments accrue interest at 1.5% per month."),
  hr(),
  h2("4. Independent Contractor"),
  p("Consultant is an independent contractor and not an employee, partner, or agent of Client. Consultant is solely responsible for all taxes, insurance, and employee benefits for its personnel. Nothing in this Agreement creates an employment relationship."),
  hr(),
  h2("5. Intellectual Property and Work Product"),
  p("5.1 ", { text: "Work Product Assignment.", bold: true }, " Upon receipt of full payment, Consultant assigns to Client all right, title, and interest in Deliverables specifically created for Client under this Agreement, including all copyrights, patents, and trade secrets embodied therein."),
  p("5.2 ", { text: "Consultant Tools.", bold: true }, " Consultant retains all rights in its pre-existing tools, methodologies, frameworks, and know-how (\"Consultant Tools\"). To the extent Deliverables incorporate Consultant Tools, Consultant grants Client a perpetual, non-exclusive licence to use those tools solely as embedded in the Deliverables."),
  p("5.3 ", { text: "Third-Party Components.", bold: true }, " Consultant shall disclose any open-source or third-party components incorporated in Deliverables, along with applicable licence terms."),
  hr(),
  h2("6. Confidentiality"),
  p("Each party shall protect the other's Confidential Information with at least the same degree of care it uses for its own confidential information (not less than reasonable care) and shall not disclose it to third parties without prior written consent. This obligation survives termination for five (5) years."),
  hr(),
  h2("7. Representations and Warranties"),
  p("7.1 Consultant represents that: (a) it has the full authority to enter into this Agreement; (b) Deliverables will not infringe any third-party intellectual property rights; and (c) it shall comply with all applicable laws in performing the services."),
  p("7.2 Client represents that: (a) it has the full authority to enter into this Agreement; and (b) all information and materials provided to Consultant are accurate and do not infringe any third-party rights."),
  hr(),
  h2("8. Limitation of Liability"),
  p("CONSULTANT'S TOTAL LIABILITY SHALL NOT EXCEED THE TOTAL FEES PAID UNDER THIS AGREEMENT. NEITHER PARTY SHALL BE LIABLE FOR INDIRECT, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. These limitations do not apply to indemnification obligations or wilful misconduct."),
  hr(),
  h2("9. Indemnification"),
  p("Each party shall indemnify and defend the other against third-party claims arising from: (a) its material breach of this Agreement; (b) its negligence or wilful misconduct; or (c) infringement of third-party intellectual property rights caused by its materials."),
  hr(),
  h2("10. Term and Termination"),
  p("10.1 ", { text: "Term.", bold: true }, " This Agreement commences on the Effective Date and continues until all SOW obligations are fulfilled, unless terminated earlier."),
  p("10.2 ", { text: "Termination for Convenience.", bold: true }, " Client may terminate this Agreement with thirty (30) days' written notice. Client shall pay for all work performed and non-cancellable expenses incurred through the termination date."),
  p("10.3 ", { text: "Termination for Cause.", bold: true }, " Either party may terminate for material breach uncured within fifteen (15) days of written notice."),
  hr(),
  h2("11. General Provisions"),
  p("11.1 ", { text: "Governing Law.", bold: true }, " This Agreement is governed by the laws of the State of Texas, without regard to conflict of law principles."),
  p("11.2 ", { text: "Dispute Resolution.", bold: true }, " Disputes shall first be subject to good-faith negotiation. If unresolved within 30 days, disputes shall be submitted to binding arbitration in Austin, Texas, under the AAA Commercial Rules."),
  p("11.3 ", { text: "Assignment.", bold: true }, " Neither party may assign this Agreement without the other's prior written consent, except in connection with a merger, acquisition, or sale of all or substantially all of its assets."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date."),
  p({ text: "TechFlow Inc. (Consultant)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________"),
  p({ text: "Initech Solutions (Client)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________")
);

const salesContract2Html = `
<h1>Professional Services and Consulting Agreement</h1>
<p>This Professional Services and Consulting Agreement ("Agreement") is entered into as of May 1, 2026 by and between TechFlow Inc. ("Consultant") and Initech Solutions ("Client").</p>
<hr/>
<h2>1. Scope of Services</h2>
<p>1.1 <strong>Statement of Work.</strong> Services described in Exhibit A. Additional services require a written Change Order.</p>
<p>1.2 <strong>Standard of Performance.</strong> Professional, workmanlike manner consistent with industry standards.</p>
<p>1.3 <strong>Client Cooperation.</strong> Client provides timely access to personnel, systems, and information.</p>
<hr/>
<h2>2. Deliverables and Acceptance</h2>
<p>2.1 <strong>Deliverables.</strong> Per milestones in the SOW.</p>
<p>2.2 <strong>Acceptance.</strong> 10 business days to accept or provide written deficiency notice. Silence = acceptance.</p>
<p>2.3 <strong>Revision Rounds.</strong> Two rounds included; additional revisions billed at standard rate.</p>
<hr/>
<h2>3. Fees and Payment</h2>
<p>3.1 <strong>Project Fee.</strong> USD $95,000 payable in four equal milestones of $23,750.</p>
<ul><li>25% on execution</li><li>25% on Phase 1 acceptance</li><li>25% on Phase 2 acceptance</li><li>25% on final acceptance</li></ul>
<p>3.2 <strong>Expenses.</strong> Pre-approved out-of-pocket expenses reimbursed within 30 days.</p>
<p>3.3 <strong>Payment Terms.</strong> Net 30; 1.5%/month late interest.</p>
<hr/>
<h2>4. Independent Contractor</h2>
<p>Consultant is an independent contractor, not an employee. Solely responsible for own taxes and benefits.</p>
<hr/>
<h2>5. Intellectual Property</h2>
<p>5.1 <strong>Assignment.</strong> Upon full payment, Consultant assigns all rights in custom Deliverables to Client.</p>
<p>5.2 <strong>Consultant Tools.</strong> Perpetual non-exclusive licence granted for embedded pre-existing tools.</p>
<p>5.3 <strong>Third-Party.</strong> Consultant discloses open-source components and applicable licences.</p>
<hr/>
<h2>6. Confidentiality</h2>
<p>Mutual confidentiality obligation surviving termination for five (5) years.</p>
<hr/>
<h2>7. Representations and Warranties</h2>
<p>Both parties warrant authority to contract. Consultant warrants Deliverables will not infringe third-party IP.</p>
<hr/>
<h2>8. Limitation of Liability</h2>
<p>TOTAL LIABILITY CAPPED AT FEES PAID. NO INDIRECT OR CONSEQUENTIAL DAMAGES.</p>
<hr/>
<h2>9. Indemnification</h2>
<p>Mutual indemnification for third-party claims arising from breach, negligence, or IP infringement.</p>
<hr/>
<h2>10. Term and Termination</h2>
<p>10.1 Continues until SOW fulfilled. 10.2 Client may terminate on 30 days' notice; pays for work done. 10.3 Either party may terminate for uncured material breach.</p>
<hr/>
<h2>11. General Provisions</h2>
<p>Governing Law: Texas. Disputes: AAA arbitration in Austin. Assignment: requires written consent.</p>
<hr/>
<h2>Signature Block</h2>
<p><strong>TechFlow Inc. (Consultant)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
<p><strong>Initech Solutions (Client)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
`;

// ── 3. Commercial Office Purchase Agreement (REAL_ESTATE) ─────

const realEstateContract1Json = doc(
  h1("Commercial Real Estate Purchase Agreement"),
  p("This Commercial Real Estate Purchase Agreement (\"Agreement\") is entered into as of April 15, 2026 (\"Effective Date\") by and between Globex Industries, a Tennessee corporation (\"Seller\"), and TechFlow Inc., a Delaware corporation (\"Buyer\")."),
  hr(),
  h2("1. Property Description"),
  p("1.1 ", { text: "Property.", bold: true }, " Seller agrees to sell, and Buyer agrees to purchase, the real property located at 1200 Commerce Drive, Suite 400, Shelbyville, Tennessee 37160, together with all improvements, fixtures, and appurtenances thereon (collectively, the \"Property\"), legally described as: Lot 14, Block C, Shelbyville Commerce Park, Plat Book 22, Page 118, Bedford County Register of Deeds."),
  p("1.2 ", { text: "Included Personal Property.", bold: true }, " The following personal property is included in the purchase: all permanently installed fixtures, built-in appliances, HVAC systems, electrical systems, plumbing fixtures, and parking lot improvements."),
  hr(),
  h2("2. Purchase Price and Deposit"),
  p("2.1 ", { text: "Purchase Price.", bold: true }, " The total purchase price for the Property is USD $2,400,000 (\"Purchase Price\"), payable as follows:"),
  bullet(
    "Earnest Money Deposit: $72,000 (3%) due within 3 business days of execution, held in escrow",
    "Additional Deposit: $48,000 due within 5 business days after expiration of the Inspection Period",
    "Balance of Purchase Price: $2,280,000 due at Closing"
  ),
  p("2.2 ", { text: "Earnest Money.", bold: true }, " The Earnest Money Deposit shall be held in a trust account by the Escrow Agent (Title Company). If Closing occurs, the deposit shall be applied to the Purchase Price. If Buyer terminates pursuant to a contingency, the deposit shall be refunded to Buyer."),
  hr(),
  h2("3. Financing Contingency"),
  p("3.1 ", { text: "Financing.", bold: true }, " This Agreement is contingent upon Buyer obtaining written financing commitment for a commercial mortgage loan on the following terms:"),
  bullet(
    "Loan amount: not less than $1,800,000 (75% LTV)",
    "Interest rate: not more than 7.5% per annum (fixed or adjustable)",
    "Loan term: not less than 10 years",
    "Commitment deadline: 30 days from Effective Date"
  ),
  p("3.2 ", { text: "Financing Failure.", bold: true }, " If Buyer is unable to obtain a satisfactory financing commitment by the deadline despite good-faith efforts, Buyer may terminate this Agreement by written notice and receive a full refund of all deposits."),
  hr(),
  h2("4. Due Diligence and Inspection"),
  p("4.1 ", { text: "Inspection Period.", bold: true }, " Buyer shall have thirty (30) days from the Effective Date (\"Inspection Period\") to conduct, at Buyer's expense, all physical, environmental, financial, and legal due diligence."),
  p("4.2 ", { text: "Inspections.", bold: true }, " Buyer may inspect, test, and investigate all aspects of the Property, including:"),
  bullet(
    "Structural and mechanical systems (roof, HVAC, electrical, plumbing)",
    "Phase I Environmental Site Assessment (and Phase II if warranted)",
    "Survey and boundary verification",
    "Zoning, permitting, and land-use compliance",
    "Review of all leases, service contracts, and title documents"
  ),
  p("4.3 ", { text: "Termination Right.", bold: true }, " If Buyer, in its sole discretion, is not satisfied with any aspect of its due diligence, Buyer may terminate this Agreement by written notice prior to expiration of the Inspection Period and receive a full refund of the Earnest Money Deposit."),
  hr(),
  h2("5. Title and Survey"),
  p("5.1 ", { text: "Title Commitment.", bold: true }, " Within 10 days of the Effective Date, Seller shall provide Buyer with a current title commitment for an ALTA owner's policy of title insurance, together with all documents referenced therein."),
  p("5.2 ", { text: "Title Review.", bold: true }, " Buyer shall have 15 days to review the title commitment and notify Seller of any title defects or objections. Seller shall have 15 days to cure objections. If Seller cannot cure, Buyer may terminate and receive a full deposit refund."),
  p("5.3 ", { text: "Survey.", bold: true }, " Buyer may obtain an ALTA/NSPS land title survey at Buyer's expense. Survey exceptions shall be treated as title objections."),
  p("5.4 ", { text: "Title Insurance.", bold: true }, " At Closing, Seller shall provide an ALTA owner's policy of title insurance in the amount of the Purchase Price, insuring Buyer's fee simple title, free of all liens and encumbrances except permitted exceptions."),
  hr(),
  h2("6. Representations and Warranties of Seller"),
  p("Seller represents and warrants to Buyer as of the Effective Date and as of Closing:"),
  bullet(
    "Seller has full legal authority to execute this Agreement and convey the Property",
    "There are no pending or threatened litigation, condemnation, or governmental proceedings affecting the Property",
    "Seller has not received written notice of any code violations or required repairs from any governmental authority",
    "All utility services (water, sewer, electric, gas) are in good working order and are connected to public systems",
    "There are no undisclosed leases, tenancies, or occupancy agreements affecting the Property",
    "Seller has no actual knowledge of any Hazardous Materials on the Property not previously disclosed"
  ),
  hr(),
  h2("7. Condition of Property and Risk of Loss"),
  p("7.1 ", { text: "As-Is Sale.", bold: true }, " Subject to Seller's representations and Buyer's right to inspect, Buyer accepts the Property \"as is\" as of the expiration of the Inspection Period. Seller makes no further warranties regarding the condition of the Property."),
  p("7.2 ", { text: "Risk of Loss.", bold: true }, " Risk of loss shall remain with Seller until Closing. If the Property is materially damaged before Closing, Buyer may elect to: (a) proceed to Closing and receive insurance proceeds; or (b) terminate and receive a full refund of all deposits."),
  hr(),
  h2("8. Closing"),
  p("8.1 ", { text: "Closing Date.", bold: true }, " Closing shall occur within 45 days of the expiration of the Inspection Period, or such other date as the parties mutually agree in writing."),
  p("8.2 ", { text: "Closing Costs.", bold: true }, " Seller shall pay: transfer taxes, deed preparation, and Seller's attorney fees. Buyer shall pay: title insurance premium, recording fees, loan origination costs, and Buyer's attorney fees. Each party bears its own closing costs not specifically allocated herein."),
  p("8.3 ", { text: "Closing Deliverables.", bold: true }, " At Closing, Seller shall deliver: (a) a special warranty deed conveying fee simple title; (b) an ALTA owner's title insurance policy; (c) a certificate of no liens; (d) all keys and access codes; and (e) assignment of all transferable warranties and service contracts."),
  hr(),
  h2("9. Broker Disclosure"),
  p("Buyer is represented by Buyer's Broker. Seller is represented by Seller's Broker. Each party is responsible for the fees of its own broker. The parties acknowledge that no broker has been promised a fee by the other party."),
  hr(),
  h2("10. General Provisions"),
  p("10.1 ", { text: "Governing Law.", bold: true }, " This Agreement is governed by the laws of the State of Tennessee."),
  p("10.2 ", { text: "Time is of the Essence.", bold: true }, " All dates and deadlines in this Agreement are of the essence."),
  p("10.3 ", { text: "Entire Agreement.", bold: true }, " This Agreement constitutes the entire agreement between the parties and supersedes all prior negotiations and representations. Amendments must be in writing signed by both parties."),
  p("10.4 ", { text: "Counterparts.", bold: true }, " This Agreement may be executed in counterparts, including electronic signatures, each of which shall be deemed an original."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties execute this Agreement as of the Effective Date."),
  p({ text: "Globex Industries (Seller)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________"),
  p({ text: "TechFlow Inc. (Buyer)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________")
);

const realEstateContract1Html = `
<h1>Commercial Real Estate Purchase Agreement</h1>
<p>This Agreement is entered into as of April 15, 2026 by and between Globex Industries ("Seller") and TechFlow Inc. ("Buyer").</p>
<hr/>
<h2>1. Property Description</h2>
<p>1.1 <strong>Property.</strong> 1200 Commerce Drive, Suite 400, Shelbyville, Tennessee 37160. Legal description: Lot 14, Block C, Shelbyville Commerce Park.</p>
<p>1.2 <strong>Included Personal Property.</strong> All permanently installed fixtures, HVAC, electrical, and plumbing systems.</p>
<hr/>
<h2>2. Purchase Price and Deposit</h2>
<p>2.1 <strong>Purchase Price.</strong> USD $2,400,000.</p>
<ul><li>Earnest Money: $72,000 (3%) within 3 business days</li><li>Additional Deposit: $48,000 after Inspection Period</li><li>Balance: $2,280,000 at Closing</li></ul>
<p>2.2 <strong>Earnest Money.</strong> Held in escrow; applied at Closing or refunded on contingency termination.</p>
<hr/>
<h2>3. Financing Contingency</h2>
<p>Buyer must obtain commitment for ≥$1,800,000 at ≤7.5% within 30 days. If unable, Buyer may terminate and receive full deposit refund.</p>
<hr/>
<h2>4. Due Diligence and Inspection</h2>
<p>4.1 <strong>Inspection Period.</strong> 30 days from Effective Date.</p>
<p>4.2 <strong>Inspections:</strong></p>
<ul><li>Structural and mechanical systems</li><li>Phase I Environmental Assessment</li><li>Survey and boundary verification</li><li>Zoning and permitting compliance</li><li>Review of all leases and title documents</li></ul>
<p>4.3 <strong>Termination Right.</strong> Buyer may terminate at sole discretion before Inspection Period expires.</p>
<hr/>
<h2>5. Title and Survey</h2>
<p>ALTA title commitment within 10 days. 15-day review period. Seller cures objections within 15 days. ALTA owner's title insurance policy at Closing.</p>
<hr/>
<h2>6. Seller Representations</h2>
<ul><li>Full legal authority to convey</li><li>No pending litigation or condemnation</li><li>No code violations or required repairs</li><li>All utilities in good working order</li><li>No undisclosed leases or tenancies</li><li>No known Hazardous Materials</li></ul>
<hr/>
<h2>7. Condition and Risk of Loss</h2>
<p>Property sold "as-is" after Inspection Period. Risk of loss remains with Seller until Closing.</p>
<hr/>
<h2>8. Closing</h2>
<p>8.1 Within 45 days of Inspection Period expiration. 8.2 Transfer taxes and deed costs: Seller. Title insurance and recording: Buyer. 8.3 Seller delivers: special warranty deed, ALTA policy, certificate of no liens, keys, and warranties.</p>
<hr/>
<h2>9. Broker Disclosure</h2>
<p>Each party is responsible for its own broker's fees.</p>
<hr/>
<h2>10. General Provisions</h2>
<p>Governing Law: Tennessee. Time is of the essence. Entire agreement. Electronic signatures valid.</p>
<hr/>
<h2>Signature Block</h2>
<p><strong>Globex Industries (Seller)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
<p><strong>TechFlow Inc. (Buyer)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
`;

// ── 4. Commercial Lease Agreement (REAL_ESTATE) ───────────────

const realEstateContract2Json = doc(
  h1("Commercial Lease Agreement"),
  p("This Commercial Lease Agreement (\"Lease\") is entered into as of June 1, 2026 (\"Commencement Date\") by and between Acme Corporation, an Illinois corporation (\"Landlord\"), and TechFlow Inc., a Delaware corporation (\"Tenant\")."),
  hr(),
  h2("1. Premises"),
  p("1.1 ", { text: "Demised Premises.", bold: true }, " Landlord hereby leases to Tenant, and Tenant hereby leases from Landlord, approximately 8,500 rentable square feet of office space (\"Premises\"), located on the third floor of the building at 123 Industrial Blvd, Springfield, Illinois 62701 (the \"Building\"), as shown on the floor plan attached as Exhibit A."),
  p("1.2 ", { text: "Common Areas.", bold: true }, " Tenant shall have non-exclusive access to all common areas of the Building, including lobbies, restrooms, elevators, stairwells, and parking facilities, subject to Landlord's reasonable rules and regulations."),
  hr(),
  h2("2. Term"),
  p("2.1 ", { text: "Initial Term.", bold: true }, " The initial term of this Lease is five (5) years, commencing on June 1, 2026 and expiring on May 31, 2031 (\"Initial Term\")."),
  p("2.2 ", { text: "Holdover.", bold: true }, " If Tenant remains in possession after the expiration of the Term without a new lease, Tenant shall become a month-to-month tenant at 150% of the last monthly Base Rent, subject to all other terms of this Lease."),
  hr(),
  h2("3. Base Rent"),
  p("3.1 ", { text: "Annual Rent.", bold: true }, " Tenant shall pay Base Rent as follows:"),
  bullet(
    "Lease Year 1 (June 1, 2026 – May 31, 2027): $360,000/year ($30,000/month)",
    "Lease Year 2 (June 1, 2027 – May 31, 2028): $370,800/year ($30,900/month) — 3% increase",
    "Lease Year 3 (June 1, 2028 – May 31, 2029): $381,924/year ($31,827/month) — 3% increase",
    "Lease Year 4 (June 1, 2029 – May 31, 2030): $393,382/year ($32,782/month) — 3% increase",
    "Lease Year 5 (June 1, 2030 – May 31, 2031): $405,183/year ($33,765/month) — 3% increase"
  ),
  p("3.2 ", { text: "Payment.", bold: true }, " Base Rent is due on the first day of each calendar month. A late charge of 5% of the monthly Base Rent shall apply to any payment received after the 5th of the month."),
  p("3.3 ", { text: "Free Rent.", bold: true }, " Tenant shall have a rent abatement for the first two (2) months of the Initial Term, provided Tenant is not in default."),
  hr(),
  h2("4. Security Deposit"),
  p("4.1 Upon execution of this Lease, Tenant shall pay a security deposit of $90,000 (three months' Base Rent) (\"Security Deposit\"). The Security Deposit shall be held by Landlord as security for Tenant's faithful performance of all Lease obligations. Landlord shall return the Security Deposit, less any amounts properly withheld for repair or unpaid rent, within thirty (30) days of Tenant vacating the Premises."),
  hr(),
  h2("5. Operating Expenses and Additional Rent"),
  p("5.1 ", { text: "NNN Structure.", bold: true }, " This Lease is a triple-net (NNN) lease. In addition to Base Rent, Tenant shall pay Tenant's proportionate share (calculated as Premises RSF ÷ Total Building RSF) of all Operating Expenses, including:"),
  bullet(
    "Real estate taxes and assessments",
    "Building insurance premiums (property and general liability)",
    "Janitorial services for common areas",
    "Maintenance and repairs to structure, roof, and common systems",
    "Property management fees (not to exceed 5% of gross rents)"
  ),
  p("5.2 ", { text: "Reconciliation.", bold: true }, " Landlord shall provide an annual Operating Expense reconciliation within 90 days of each calendar year end. Tenant may audit Operating Expense records within 12 months of receipt of reconciliation, at Tenant's expense."),
  hr(),
  h2("6. Use of Premises"),
  p("6.1 Tenant shall use the Premises solely for general office use and ancillary purposes. Tenant shall not use the Premises for any illegal purpose or in any manner that would violate any certificate of occupancy, increase insurance rates, or constitute a nuisance."),
  p("6.2 Tenant shall comply with all applicable laws, ordinances, regulations, and orders of governmental authorities pertaining to the Premises."),
  hr(),
  h2("7. Maintenance and Repairs"),
  p("7.1 ", { text: "Landlord's Obligations.", bold: true }, " Landlord shall maintain and repair: the Building structure, roof, exterior walls, parking areas, common areas, and base building mechanical, electrical, and plumbing systems."),
  p("7.2 ", { text: "Tenant's Obligations.", bold: true }, " Tenant shall maintain and repair the Premises interior, including floor coverings, interior walls and ceilings, interior doors, supplemental HVAC units, and all Tenant-installed equipment."),
  hr(),
  h2("8. Alterations and Improvements"),
  p("8.1 ", { text: "Tenant Improvements.", bold: true }, " Tenant may not make structural alterations without Landlord's prior written consent. Non-structural improvements not exceeding $25,000 individually may be made with prior written notice to Landlord."),
  p("8.2 ", { text: "Restoration.", bold: true }, " At Lease expiration, Landlord may require Tenant to remove any alterations and restore the Premises to their original condition, at Tenant's expense."),
  p("8.3 ", { text: "Tenant Improvement Allowance.", bold: true }, " Landlord shall provide Tenant an improvement allowance of $42,500 ($5/RSF) to be applied toward Tenant's initial build-out costs."),
  hr(),
  h2("9. Insurance"),
  p("9.1 ", { text: "Tenant's Insurance.", bold: true }, " Tenant shall maintain at all times:"),
  bullet(
    "Commercial General Liability: $2,000,000 per occurrence / $4,000,000 aggregate",
    "Property insurance on Tenant's personal property at replacement cost",
    "Business interruption insurance for at least 12 months of revenue",
    "Workers' compensation as required by law"
  ),
  p("9.2 ", { text: "Certificates.", bold: true }, " Tenant shall provide Landlord with certificates of insurance prior to occupancy and within 10 days of each renewal. Landlord shall be named as an additional insured."),
  hr(),
  h2("10. Default and Remedies"),
  p("10.1 ", { text: "Events of Default.", bold: true }, " Each of the following constitutes an Event of Default: (a) failure to pay rent within 5 days of written notice; (b) material breach of any covenant not cured within 30 days of written notice; (c) insolvency, bankruptcy, or assignment for the benefit of creditors."),
  p("10.2 ", { text: "Remedies.", bold: true }, " Upon an Event of Default, Landlord may: (a) terminate this Lease; (b) re-enter and relet the Premises; or (c) accelerate all remaining rent. Landlord shall have a duty to mitigate damages."),
  hr(),
  h2("11. Renewal Option"),
  p("Provided Tenant is not in default, Tenant shall have one (1) option to renew this Lease for an additional five (5) year term at then-prevailing market rent (but not less than the last month's Base Rent). Tenant must exercise this option by written notice at least 9 months prior to Lease expiration."),
  hr(),
  h2("12. General Provisions"),
  p("12.1 ", { text: "Governing Law.", bold: true }, " Illinois law governs this Lease."),
  p("12.2 ", { text: "Quiet Enjoyment.", bold: true }, " Landlord covenants that Tenant, upon paying rent and performing all obligations, shall peaceably and quietly hold and enjoy the Premises."),
  p("12.3 ", { text: "Subordination.", bold: true }, " This Lease is subordinate to all existing and future mortgages on the Building, provided that any lender's foreclosure shall not disturb Tenant's possession so long as Tenant is not in default (SNDA Agreement)."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties execute this Lease as of the Commencement Date."),
  p({ text: "Acme Corporation (Landlord)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________"),
  p({ text: "TechFlow Inc. (Tenant)", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: __________________________________"),
  p("Date: ___________________________________")
);

const realEstateContract2Html = `
<h1>Commercial Lease Agreement</h1>
<p>This Lease is entered into as of June 1, 2026 by and between Acme Corporation ("Landlord") and TechFlow Inc. ("Tenant").</p>
<hr/>
<h2>1. Premises</h2>
<p>~8,500 RSF on the 3rd floor, 123 Industrial Blvd, Springfield, IL 62701. Non-exclusive access to common areas.</p>
<hr/>
<h2>2. Term</h2>
<p>Five (5) years: June 1, 2026 – May 31, 2031. Holdover at 150% of last monthly rent.</p>
<hr/>
<h2>3. Base Rent</h2>
<ul>
<li>Year 1: $360,000/year ($30,000/month)</li>
<li>Year 2: $370,800/year (+3%)</li>
<li>Year 3: $381,924/year (+3%)</li>
<li>Year 4: $393,382/year (+3%)</li>
<li>Year 5: $405,183/year (+3%)</li>
</ul>
<p>Due 1st of month; 5% late charge after 5th. Two months' free rent at start.</p>
<hr/>
<h2>4. Security Deposit</h2>
<p>$90,000 (3 months). Returned within 30 days of vacating, less permitted deductions.</p>
<hr/>
<h2>5. Operating Expenses (NNN)</h2>
<p>Tenant pays proportionate share of taxes, insurance, maintenance, janitorial, and management fees (≤5%).</p>
<hr/>
<h2>6. Use of Premises</h2>
<p>General office use only. Comply with all applicable laws.</p>
<hr/>
<h2>7. Maintenance and Repairs</h2>
<p>Landlord: structure, roof, common areas. Tenant: Premises interior, floor coverings, supplemental HVAC.</p>
<hr/>
<h2>8. Alterations</h2>
<p>Consent required for structural changes. Non-structural ≤$25,000 with notice. $42,500 TI allowance ($5/RSF).</p>
<hr/>
<h2>9. Insurance</h2>
<ul><li>CGL: $2M/$4M aggregate</li><li>Property at replacement cost</li><li>Business interruption: 12 months</li><li>Workers' comp as required by law</li></ul>
<hr/>
<h2>10. Default and Remedies</h2>
<p>Default: non-payment (5-day cure), material breach (30-day cure), insolvency. Remedies: termination, re-entry, rent acceleration.</p>
<hr/>
<h2>11. Renewal Option</h2>
<p>One 5-year renewal at market rent (≥ last month's Base Rent). Exercise by written notice 9 months prior to expiry.</p>
<hr/>
<h2>12. General Provisions</h2>
<p>Governing Law: Illinois. Quiet enjoyment covenant. SNDA for mortgages.</p>
<hr/>
<h2>Signature Block</h2>
<p><strong>Acme Corporation (Landlord)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
<p><strong>TechFlow Inc. (Tenant)</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: __________________________________<br/>Date: ___________________________________</p>
`;

// ── 5. Senior Software Engineer Employment Agreement (EMPLOYMENT)

const employmentContract1Json = doc(
  h1("Employment Agreement — Senior Software Engineer"),
  p("This Employment Agreement (\"Agreement\") is entered into as of April 1, 2026 (\"Start Date\") by and between TechFlow Inc., a Delaware corporation (\"Company\"), and Jordan M. Rivera (\"Employee\")."),
  hr(),
  h2("1. Position and Duties"),
  p("1.1 ", { text: "Position.", bold: true }, " Employee is hired as Senior Software Engineer, reporting to the Vice President of Engineering. Employee shall be based at the Company's Springfield, Illinois office, with a hybrid work arrangement (minimum 3 days per week in-office)."),
  p("1.2 ", { text: "Duties.", bold: true }, " Employee shall perform the duties and responsibilities customarily associated with the role of Senior Software Engineer, including but not limited to: designing, developing, and maintaining distributed software systems; conducting code reviews; mentoring junior engineers; participating in architecture decisions; and contributing to Agile sprint planning and execution."),
  p("1.3 ", { text: "Full-Time Commitment.", bold: true }, " Employee shall devote full business time and attention to the Company. During employment, Employee shall not engage in any other business activity that conflicts with Employee's duties or the Company's interests, without prior written consent."),
  hr(),
  h2("2. Compensation"),
  p("2.1 ", { text: "Base Salary.", bold: true }, " The Company shall pay Employee an annual base salary of USD $145,000, payable bi-weekly in equal instalments, less applicable withholdings and deductions."),
  p("2.2 ", { text: "Annual Performance Bonus.", bold: true }, " Employee is eligible for an annual discretionary performance bonus of up to 15% of base salary ($21,750), based on the Company's and Employee's achievement of mutually agreed goals. Bonus is paid in Q1 of the following year. Employee must be employed on the bonus payment date to receive any bonus."),
  p("2.3 ", { text: "Equity.", bold: true }, " Subject to Board approval and the Company's Equity Incentive Plan, Employee will be granted an option to purchase 25,000 shares of Company common stock at the fair market value on the grant date. Options vest over four (4) years with a one-year cliff (25% on the first anniversary) and monthly vesting thereafter."),
  p("2.4 ", { text: "Salary Reviews.", bold: true }, " The Company will conduct annual compensation reviews in December of each year, with any adjustments effective January 1 of the following year."),
  hr(),
  h2("3. Benefits"),
  p("3.1 Employee is eligible for the following benefits, subject to the terms of the applicable benefit plans:"),
  bullet(
    "Medical, dental, and vision insurance (Company pays 90% of Employee-only premium; 70% of dependent premiums)",
    "401(k) plan with Company match of 100% of Employee contributions up to 4% of base salary",
    "Flexible PTO policy (minimum 15 days recommended; no accrual, no payout at termination)",
    "20 weeks' paid parental leave (primary caregiver) / 10 weeks (secondary caregiver)",
    "Annual professional development budget of $2,500 per year",
    "Home office stipend of $1,000 upon hire",
    "Life and long-term disability insurance at 1× annual base salary"
  ),
  hr(),
  h2("4. At-Will Employment"),
  p("Employee's employment with the Company is at-will, meaning either party may terminate the employment relationship at any time, with or without cause, and with or without notice, subject to Section 9. Nothing in this Agreement alters the at-will nature of the employment relationship."),
  hr(),
  h2("5. Confidential Information"),
  p("5.1 ", { text: "Definition.", bold: true }, " \"Confidential Information\" means all non-public information of the Company, including technical data, trade secrets, know-how, source code, customer lists, business plans, financial information, product roadmaps, and all other proprietary information, whether or not marked as confidential."),
  p("5.2 ", { text: "Obligations.", bold: true }, " Employee shall: (a) hold all Confidential Information in strict confidence; (b) use Confidential Information solely for Company purposes; (c) not disclose Confidential Information to third parties without prior written consent; and (d) promptly return all Confidential Information upon termination."),
  p("5.3 ", { text: "Survival.", bold: true }, " This obligation survives the termination of employment indefinitely with respect to trade secrets, and for three (3) years with respect to other Confidential Information."),
  hr(),
  h2("6. Intellectual Property Assignment"),
  p("6.1 ", { text: "Assignment.", bold: true }, " Employee agrees that all inventions, works of authorship, software, discoveries, improvements, and other works (\"Work Product\") created by Employee, alone or with others, during employment that: (a) relate to the Company's current or anticipated business; (b) result from work performed for the Company; or (c) use Company resources, are the exclusive property of the Company."),
  p("6.2 Employee hereby irrevocably assigns to the Company all right, title, and interest in all Work Product, including all copyrights, patents, trade secrets, and other intellectual property rights."),
  p("6.3 ", { text: "Prior Inventions.", bold: true }, " Employee has listed on Exhibit A all inventions made prior to employment that Employee wishes to exclude from this assignment. If no list is attached, Employee represents that there are no prior inventions to be excluded."),
  hr(),
  h2("7. Non-Solicitation"),
  p("During employment and for twelve (12) months following termination, Employee shall not, directly or indirectly:"),
  bullet(
    "Solicit, recruit, or induce any Company employee or contractor to terminate their relationship with the Company",
    "Solicit any customer, client, or business partner of the Company with whom Employee had material contact during the last 24 months of employment, for the purpose of selling competing products or services"
  ),
  hr(),
  h2("8. Non-Compete"),
  p("8.1 During employment and for six (6) months following termination, Employee shall not engage in, or provide services to, any Competing Business within the Restricted Territory."),
  p("8.2 \"Competing Business\" means any entity that provides substantially similar software development, SaaS platform, or technology services to those offered by the Company during Employee's last 12 months of employment."),
  p("8.3 \"Restricted Territory\" means the United States."),
  p("8.4 If any court finds this restriction unenforceable, the restriction shall be modified to the minimum extent necessary to make it enforceable."),
  hr(),
  h2("9. Termination"),
  p("9.1 ", { text: "By Company Without Cause.", bold: true }, " The Company may terminate Employee's employment without cause upon two (2) weeks' written notice or, at the Company's election, payment of two weeks' base salary in lieu of notice."),
  p("9.2 ", { text: "By Company For Cause.", bold: true }, " The Company may terminate immediately for Cause, defined as: (a) material breach of this Agreement; (b) fraud, dishonesty, or wilful misconduct; (c) conviction of a felony; or (d) material violation of Company policy."),
  p("9.3 ", { text: "By Employee.", bold: true }, " Employee may resign upon two (2) weeks' written notice to the Company."),
  hr(),
  h2("10. General Provisions"),
  p("10.1 ", { text: "Governing Law.", bold: true }, " This Agreement is governed by the laws of the State of Illinois."),
  p("10.2 ", { text: "Dispute Resolution.", bold: true }, " Any dispute arising from or relating to this Agreement shall be resolved by binding arbitration in Springfield, Illinois, under the AAA Employment Arbitration Rules, except that either party may seek injunctive relief in a court of competent jurisdiction."),
  p("10.3 ", { text: "Entire Agreement.", bold: true }, " This Agreement, together with all Exhibits, constitutes the entire agreement between the parties regarding employment and supersedes all prior offers, negotiations, and agreements."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties execute this Agreement as of the Start Date."),
  p({ text: "TechFlow Inc.", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: Chief People Officer"),
  p("Date: ___________________________________"),
  p({ text: "Jordan M. Rivera (Employee)", bold: true }),
  p("Signature: _______________________________"),
  p("Date: ___________________________________")
);

const employmentContract1Html = `
<h1>Employment Agreement — Senior Software Engineer</h1>
<p>This Agreement is entered into as of April 1, 2026 by and between TechFlow Inc. ("Company") and Jordan M. Rivera ("Employee").</p>
<hr/>
<h2>1. Position and Duties</h2>
<p>1.1 <strong>Position.</strong> Senior Software Engineer, reporting to VP Engineering. Hybrid (min 3 days in-office, Springfield, IL).</p>
<p>1.2 <strong>Duties.</strong> Design, develop, and maintain distributed systems; code reviews; mentor junior engineers; architecture decisions; Agile participation.</p>
<p>1.3 <strong>Full-Time Commitment.</strong> No conflicting outside business activities without prior written consent.</p>
<hr/>
<h2>2. Compensation</h2>
<p>2.1 <strong>Base Salary.</strong> USD $145,000/year, paid bi-weekly.</p>
<p>2.2 <strong>Performance Bonus.</strong> Up to 15% ($21,750) annually, paid Q1, must be employed on payment date.</p>
<p>2.3 <strong>Equity.</strong> 25,000 stock options at FMV on grant date; 4-year vest, 1-year cliff, monthly thereafter.</p>
<p>2.4 <strong>Salary Reviews.</strong> Annual review in December; adjustments effective January 1.</p>
<hr/>
<h2>3. Benefits</h2>
<ul>
<li>Medical/dental/vision: Company pays 90% employee-only, 70% dependent</li>
<li>401(k) with 100% match up to 4% of base</li>
<li>Flexible PTO (15 days minimum recommended)</li>
<li>Parental leave: 20 weeks primary / 10 weeks secondary</li>
<li>$2,500/year professional development budget</li>
<li>$1,000 home office stipend on hire</li>
<li>Life and LTD at 1× annual base salary</li>
</ul>
<hr/>
<h2>4. At-Will Employment</h2>
<p>Employment is at-will. Either party may terminate at any time, with or without cause.</p>
<hr/>
<h2>5. Confidential Information</h2>
<p>Employee shall maintain strict confidentiality of all Company non-public information. Obligation survives: indefinitely for trade secrets; 3 years for other Confidential Information.</p>
<hr/>
<h2>6. IP Assignment</h2>
<p>All Work Product created during employment relating to Company business is assigned to the Company, including copyrights, patents, and trade secrets. Prior inventions listed on Exhibit A are excluded.</p>
<hr/>
<h2>7. Non-Solicitation (12 months post-termination)</h2>
<ul><li>No soliciting Company employees or contractors</li><li>No soliciting customers/clients with whom Employee had material contact</li></ul>
<hr/>
<h2>8. Non-Compete (6 months post-termination)</h2>
<p>No engaging with Competing Businesses in the United States. Blue-pencil modification if unenforceable.</p>
<hr/>
<h2>9. Termination</h2>
<p>Without cause: 2 weeks' notice or pay in lieu. For cause: immediate. Employee resignation: 2 weeks' notice.</p>
<hr/>
<h2>10. General Provisions</h2>
<p>Governing Law: Illinois. Disputes: AAA Employment Arbitration, Springfield, IL. Entire Agreement.</p>
<hr/>
<h2>Signature Block</h2>
<p><strong>TechFlow Inc.</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: Chief People Officer<br/>Date: ___________________________________</p>
<p><strong>Jordan M. Rivera (Employee)</strong><br/>Signature: _______________________________<br/>Date: ___________________________________</p>
`;

// ── 6. Director of Sales Employment Agreement (EMPLOYMENT) ───

const employmentContract2Json = doc(
  h1("Employment Agreement — Director of Sales"),
  p("This Employment Agreement (\"Agreement\") is entered into as of May 15, 2026 (\"Start Date\") by and between TechFlow Inc., a Delaware corporation (\"Company\"), and Alexandra K. Chen (\"Employee\")."),
  hr(),
  h2("1. Position and Duties"),
  p("1.1 ", { text: "Position.", bold: true }, " Employee is hired as Director of Sales, a senior leadership role reporting directly to the Chief Revenue Officer. Employee shall be based primarily in Chicago, Illinois, with travel up to 40% as required."),
  p("1.2 ", { text: "Duties.", bold: true }, " Employee shall be responsible for: leading and scaling the Company's outbound sales team (currently 8 Account Executives); owning the Company's annual revenue quota; developing and executing regional sales strategy; managing key enterprise accounts; recruiting, onboarding, and coaching sales talent; and reporting weekly pipeline metrics to the CRO."),
  p("1.3 ", { text: "Full-Time Commitment.", bold: true }, " Employee shall devote full professional time and attention to the Company and shall not engage in other employment or consulting without prior written consent from the CRO."),
  hr(),
  h2("2. Compensation"),
  p("2.1 ", { text: "Base Salary.", bold: true }, " The Company shall pay Employee an annual base salary of USD $155,000, payable bi-weekly, less applicable withholdings."),
  p("2.2 ", { text: "Target Commission.", bold: true }, " Employee is eligible for variable compensation under the Company's Sales Incentive Compensation Plan (\"ICP\"), attached as Exhibit B. At 100% of quota attainment, Employee's target commission is $65,000 (bringing total target cash compensation to $220,000). Commission rates above and below target are set forth in the ICP."),
  p("2.3 ", { text: "Sales Quota.", bold: true }, " Employee's initial annual net new revenue quota is $3,200,000, subject to review and adjustment by the CRO each fiscal year in good faith consultation with Employee."),
  p("2.4 ", { text: "Draw.", bold: true }, " For the first 90 days of employment, Employee shall receive a guaranteed draw against commissions of $5,416.67/month ($65,000 annualised), recoverable from earned commissions thereafter."),
  p("2.5 ", { text: "Equity.", bold: true }, " Subject to Board approval, Employee will receive a Restricted Stock Unit (RSU) grant of 60,000 Company shares, vesting over four (4) years with a one-year cliff (25% on the first anniversary, quarterly thereafter). Vesting accelerates to 12 months' unvested RSUs on a qualifying Change of Control event."),
  p("2.6 ", { text: "Sign-On Bonus.", bold: true }, " Company shall pay Employee a one-time sign-on bonus of $15,000, payable with the first regular payroll. If Employee voluntarily resigns or is terminated for Cause within 12 months of the Start Date, Employee shall repay the full sign-on bonus."),
  hr(),
  h2("3. Benefits"),
  p("3.1 Employee shall be eligible for:"),
  bullet(
    "Medical, dental, and vision: Company pays 90% of Employee-only premiums; 75% of dependent premiums",
    "401(k) with Company match of 100% up to 5% of base salary (fully vested immediately)",
    "Flexible PTO (minimum 20 days recommended for Director-level employees)",
    "20 weeks' paid primary parental leave; 12 weeks' secondary parental leave",
    "Annual professional development budget of $5,000",
    "$500/month travel and entertainment expense account (pre-approved T&E policy)",
    "Company mobile phone plan or $100/month mobile stipend",
    "Executive life and LTD insurance at 2× annual base salary"
  ),
  hr(),
  h2("4. At-Will Employment"),
  p("Employment is at-will. Either party may terminate the relationship at any time, with or without cause, subject to the notice and severance provisions in Section 10."),
  hr(),
  h2("5. Confidential Information"),
  p("5.1 Employee acknowledges that in the course of employment Employee will have access to Confidential Information including, without limitation: customer and prospect data, pricing strategies, contract terms, commission structures, product roadmaps, and strategic business plans."),
  p("5.2 Employee shall hold all Confidential Information in strict confidence, use it solely for Company purposes, and not disclose it to any third party without prior written consent. This obligation is perpetual with respect to trade secrets and three (3) years for other Confidential Information."),
  hr(),
  h2("6. Intellectual Property Assignment"),
  p("All Work Product (including sales methodologies, playbooks, CRM customisations, and sales training materials) created by Employee during employment relating to Company business is the exclusive property of the Company. Employee hereby assigns all rights therein to the Company."),
  hr(),
  h2("7. Non-Solicitation"),
  p("During employment and for eighteen (18) months following termination, Employee shall not, directly or indirectly:"),
  bullet(
    "Solicit, recruit, or encourage any Company employee or independent contractor to leave the Company",
    "Solicit or service any customer or prospect with whom Employee had material sales contact during the last 24 months, for purposes of competing with the Company"
  ),
  hr(),
  h2("8. Non-Compete"),
  p("8.1 During employment and for twelve (12) months following termination, Employee shall not, directly or indirectly, own, manage, operate, join, control, advise, or provide services to any Competing Business in the Restricted Territory."),
  p("8.2 \"Competing Business\" means any entity that provides enterprise SaaS platforms, contract lifecycle management software, or substantially similar technology products that compete directly with the Company's core product offerings."),
  p("8.3 \"Restricted Territory\" means North America (United States and Canada)."),
  p("8.4 Company shall pay Employee's base salary for the duration of the non-compete period if enforced, in exchange for compliance."),
  hr(),
  h2("9. Representations"),
  p("Employee represents that: (a) Employee is not subject to any agreement that would prevent or restrict Employee's employment with the Company; (b) Employee has not misappropriated any trade secrets or confidential information from a prior employer; and (c) Employee has disclosed all material information relevant to this Agreement."),
  hr(),
  h2("10. Termination and Severance"),
  p("10.1 ", { text: "By Company Without Cause.", bold: true }, " If the Company terminates Employee's employment without Cause, and Employee executes a general release of claims within 21 days, Employee shall receive:"),
  bullet(
    "Four (4) months' base salary as severance, paid in regular bi-weekly installments",
    "Continued health benefits at Company expense for the severance period",
    "Accelerated vesting of 6 months of unvested RSUs"
  ),
  p("10.2 ", { text: "Change of Control Severance.", bold: true }, " If Employee is terminated without Cause or resigns for Good Reason within 12 months following a Change of Control, Employee shall receive: 6 months' base salary, continuation of benefits for 6 months, and full acceleration of all unvested RSUs."),
  p("10.3 ", { text: "For Cause.", bold: true }, " The Company may terminate Employee immediately for Cause (fraud, wilful misconduct, conviction of a felony, or material breach of this Agreement). No severance is payable on a Cause termination."),
  p("10.4 ", { text: "Resignation.", bold: true }, " Employee shall provide four (4) weeks' written notice of resignation."),
  hr(),
  h2("11. General Provisions"),
  p("11.1 ", { text: "Governing Law.", bold: true }, " This Agreement is governed by the laws of the State of Illinois."),
  p("11.2 ", { text: "Dispute Resolution.", bold: true }, " Disputes shall be resolved by binding arbitration in Chicago, Illinois, under the AAA Employment Arbitration Rules, except for injunctive relief claims."),
  p("11.3 ", { text: "Entire Agreement.", bold: true }, " This Agreement, together with Exhibit A (Prior Inventions) and Exhibit B (ICP), constitutes the entire agreement of the parties and supersedes all prior employment offers and negotiations."),
  p("11.4 ", { text: "Severability.", bold: true }, " If any provision of this Agreement is unenforceable, the remainder shall continue in full force and effect."),
  hr(),
  h2("Signature Block"),
  p("IN WITNESS WHEREOF, the parties execute this Agreement as of the Start Date."),
  p({ text: "TechFlow Inc.", bold: true }),
  p("Signature: _______________________________"),
  p("Name: ___________________________________"),
  p("Title: Chief Revenue Officer"),
  p("Date: ___________________________________"),
  p({ text: "Alexandra K. Chen (Employee)", bold: true }),
  p("Signature: _______________________________"),
  p("Date: ___________________________________")
);

const employmentContract2Html = `
<h1>Employment Agreement — Director of Sales</h1>
<p>This Agreement is entered into as of May 15, 2026 by and between TechFlow Inc. ("Company") and Alexandra K. Chen ("Employee").</p>
<hr/>
<h2>1. Position and Duties</h2>
<p>1.1 <strong>Position.</strong> Director of Sales, reporting to CRO. Based in Chicago, IL; up to 40% travel.</p>
<p>1.2 <strong>Duties.</strong> Lead sales team (8 AEs), own revenue quota, execute regional strategy, manage enterprise accounts, recruit and coach sales talent, report pipeline metrics to CRO.</p>
<p>1.3 <strong>Full-Time Commitment.</strong> No outside employment or consulting without prior written consent.</p>
<hr/>
<h2>2. Compensation</h2>
<p>2.1 <strong>Base Salary.</strong> USD $155,000/year, paid bi-weekly.</p>
<p>2.2 <strong>Target Commission.</strong> $65,000 at 100% quota ($220,000 total target cash). Per ICP (Exhibit B).</p>
<p>2.3 <strong>Sales Quota.</strong> $3,200,000 net new ARR, reviewed annually.</p>
<p>2.4 <strong>Draw.</strong> $5,416.67/month guaranteed draw for first 90 days, recoverable from commissions.</p>
<p>2.5 <strong>Equity.</strong> 60,000 RSUs; 4-year vest, 1-year cliff, quarterly thereafter. Accelerated vesting on Change of Control.</p>
<p>2.6 <strong>Sign-On Bonus.</strong> $15,000, paid with first payroll. Repayable if voluntarily resigned or terminated for Cause within 12 months.</p>
<hr/>
<h2>3. Benefits</h2>
<ul>
<li>Medical/dental/vision: 90% employee, 75% dependent</li>
<li>401(k): 100% match up to 5% (immediate vest)</li>
<li>Flexible PTO (20 days minimum recommended)</li>
<li>Parental leave: 20 weeks primary / 12 weeks secondary</li>
<li>$5,000/year professional development</li>
<li>$500/month T&amp;E account</li>
<li>Mobile phone plan or $100/month stipend</li>
<li>Executive life and LTD: 2× annual base salary</li>
</ul>
<hr/>
<h2>4. At-Will Employment</h2>
<p>Employment is at-will, subject to termination and severance provisions in Section 10.</p>
<hr/>
<h2>5. Confidential Information</h2>
<p>Strict confidence obligation for customer data, pricing, commission structures, roadmaps, and strategic plans. Perpetual for trade secrets; 3 years for other Confidential Information.</p>
<hr/>
<h2>6. IP Assignment</h2>
<p>All Work Product (sales playbooks, methodologies, CRM customisations) created during employment assigned to Company.</p>
<hr/>
<h2>7. Non-Solicitation (18 months post-termination)</h2>
<ul><li>No soliciting Company employees or contractors</li><li>No soliciting customers/prospects with material prior contact</li></ul>
<hr/>
<h2>8. Non-Compete (12 months post-termination)</h2>
<p>No competing SaaS or CLM businesses in North America. Company pays base salary during enforced period.</p>
<hr/>
<h2>9. Representations</h2>
<p>Employee is not subject to conflicting agreements; has not misappropriated prior employer's trade secrets.</p>
<hr/>
<h2>10. Termination and Severance</h2>
<p>10.1 <strong>Without Cause:</strong> 4 months' base salary, continued health benefits, 6 months RSU acceleration (upon release of claims).</p>
<p>10.2 <strong>Change of Control:</strong> 6 months' base + benefits + full RSU acceleration.</p>
<p>10.3 <strong>For Cause:</strong> Immediate; no severance.</p>
<p>10.4 <strong>Resignation:</strong> 4 weeks' written notice required.</p>
<hr/>
<h2>11. General Provisions</h2>
<p>Governing Law: Illinois. Disputes: AAA arbitration, Chicago. Entire Agreement (with Exhibits A &amp; B). Severability.</p>
<hr/>
<h2>Signature Block</h2>
<p><strong>TechFlow Inc.</strong><br/>Signature: _______________________________<br/>Name: ___________________________________<br/>Title: Chief Revenue Officer<br/>Date: ___________________________________</p>
<p><strong>Alexandra K. Chen (Employee)</strong><br/>Signature: _______________________________<br/>Date: ___________________________________</p>
`;

// ─────────────────────────────────────────────────────────────
// Main insertion function
// ─────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Inserting 6 validation contracts...\n");

  // Look up existing users and counterparties
  const manager = await prisma.user.findUniqueOrThrow({ where: { email: "manager@example.com" } });
  const editor = await prisma.user.findUniqueOrThrow({ where: { email: "editor@example.com" } });
  const admin = await prisma.user.findUniqueOrThrow({ where: { email: "admin@example.com" } });

  const acme = await prisma.counterparty.findFirstOrThrow({ where: { email: "contracts@acmecorp.com" } });
  const globex = await prisma.counterparty.findFirstOrThrow({ where: { email: "legal@globex.com" } });
  const initech = await prisma.counterparty.findFirstOrThrow({ where: { email: "procurement@initech.io" } });

  const now = new Date();
  const daysFromNow = (n: number) => new Date(now.getTime() + n * 86_400_000);

  // ── Sales 1: Enterprise SaaS Subscription Agreement ─────
  const s1 = await prisma.contract.create({
    data: {
      title: "Enterprise SaaS Subscription Agreement – Acme Corporation",
      type: "SALES",
      status: "DRAFT",
      value: 180000,
      startDate: daysFromNow(30),
      endDate: daysFromNow(395),
      templateUsed: "sales",
      contentJson: salesContract1Json,
      contentHtml: salesContract1Html,
      creatorId: manager.id,
      counterpartyId: acme.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: s1.id, userId: manager.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Sales 1: Enterprise SaaS Subscription Agreement");

  // ── Sales 2: Professional Services & Consulting ──────────
  const s2 = await prisma.contract.create({
    data: {
      title: "Professional Services and Consulting Agreement – Initech Solutions",
      type: "SALES",
      status: "DRAFT",
      value: 95000,
      startDate: daysFromNow(14),
      endDate: daysFromNow(200),
      templateUsed: "sales",
      contentJson: salesContract2Json,
      contentHtml: salesContract2Html,
      creatorId: manager.id,
      counterpartyId: initech.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: s2.id, userId: manager.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Sales 2: Professional Services and Consulting Agreement");

  // ── Real Estate 1: Commercial Office Purchase ────────────
  const r1 = await prisma.contract.create({
    data: {
      title: "Commercial Real Estate Purchase Agreement – 1200 Commerce Drive",
      type: "REAL_ESTATE",
      status: "DRAFT",
      value: 2400000,
      startDate: daysFromNow(90),
      endDate: daysFromNow(95),
      templateUsed: "real-estate",
      contentJson: realEstateContract1Json,
      contentHtml: realEstateContract1Html,
      creatorId: admin.id,
      counterpartyId: globex.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: r1.id, userId: admin.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Real Estate 1: Commercial Office Purchase Agreement");

  // ── Real Estate 2: Commercial Lease ──────────────────────
  const r2 = await prisma.contract.create({
    data: {
      title: "Commercial Lease Agreement – 123 Industrial Blvd, Suite 300",
      type: "REAL_ESTATE",
      status: "DRAFT",
      value: 360000,
      startDate: daysFromNow(60),
      endDate: daysFromNow(1885),
      renewalDate: daysFromNow(1730),
      templateUsed: "real-estate",
      contentJson: realEstateContract2Json,
      contentHtml: realEstateContract2Html,
      creatorId: admin.id,
      counterpartyId: acme.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: r2.id, userId: admin.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Real Estate 2: Commercial Lease Agreement");

  // ── Employment 1: Senior Software Engineer ───────────────
  const e1 = await prisma.contract.create({
    data: {
      title: "Employment Agreement – Senior Software Engineer (Jordan M. Rivera)",
      type: "EMPLOYMENT",
      status: "DRAFT",
      value: 145000,
      startDate: daysFromNow(30),
      endDate: daysFromNow(395),
      templateUsed: "employment",
      contentJson: employmentContract1Json,
      contentHtml: employmentContract1Html,
      creatorId: editor.id,
      counterpartyId: initech.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: e1.id, userId: editor.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Employment 1: Senior Software Engineer Agreement");

  // ── Employment 2: Director of Sales ──────────────────────
  const e2 = await prisma.contract.create({
    data: {
      title: "Employment Agreement – Director of Sales (Alexandra K. Chen)",
      type: "EMPLOYMENT",
      status: "DRAFT",
      value: 220000,
      startDate: daysFromNow(45),
      endDate: daysFromNow(410),
      templateUsed: "employment",
      contentJson: employmentContract2Json,
      contentHtml: employmentContract2Html,
      creatorId: editor.id,
      counterpartyId: globex.id,
    },
  });
  await prisma.activityLog.create({
    data: { contractId: e2.id, userId: editor.id, action: "CONTRACT_CREATED" },
  });
  console.log("✅ Employment 2: Director of Sales Agreement");

  console.log("\n🎉 All 6 validation contracts inserted successfully!\n");
  console.log("───────────────────────────────────────────────────────");
  console.log("Contract IDs:");
  console.log(`  Sales 1 (SaaS Subscription):       ${s1.id}`);
  console.log(`  Sales 2 (Professional Services):   ${s2.id}`);
  console.log(`  Real Estate 1 (Office Purchase):   ${r1.id}`);
  console.log(`  Real Estate 2 (Commercial Lease):  ${r2.id}`);
  console.log(`  Employment 1 (Sr. SW Engineer):    ${e1.id}`);
  console.log(`  Employment 2 (Director of Sales):  ${e2.id}`);
  console.log("───────────────────────────────────────────────────────\n");
}

main()
  .catch((e) => {
    console.error("❌ Failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
