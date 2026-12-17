// Concise original explanations. Detailed statutes and versioned commands remain linked.
export const learning=[
{title:'संविधान, विकास र सामान्य ज्ञान',source:'con',rows:[
['हक र कर्तव्य','धारा १६–४६ हकसँग सम्बन्धित छन्। धारा ४७ तिनको कार्यान्वयन र ४८ नागरिकका कर्तव्यबारे हो।'],
['राज्यका तह','संघ, प्रदेश र स्थानीय तहका अलग अधिकार क्रमशः अनुसूची ५, ६ र ८ मा छन्। साझा अधिकार ७ र ९ मा छन्।'],
['सूचना र गोपनीयता','धारा २७ सूचना माग्ने विषय हो। धारा २८ गोपनीयता हो। सूचना माग आएको भन्दै प्रत्येक निजी विवरण खुलाउन मिल्छ भन्ने निष्कर्ष ननिकाल्नुहोस्।'],
['तथ्य पढ्ने तरिका','तथ्य, एकाइ, वर्ष र स्रोत सँगै टिप्नुहोस्। जनसंख्या वा अर्थतन्त्रका तथ्यलाई प्रकाशन वर्षबिनाको स्थायी संख्या नमान्नुहोस्।']],example:'संविधानको अनुच्छेद र ऐनको दफा अलग हुन्। संविधान धारा २७ र सूचनाको हक ऐन दफा ७ दुवै सूचना प्राप्तिसँग जोडिए पनि तिनले फरक व्यवस्था गर्छन्।',trap:'Current affairs, census figures and office holders need dated verification. They are not currently included in this question set.'},
{title:'कार्यालय व्यवस्थापनको आधार',source:'charter',rows:[
['नागरिक बडापत्र','सेवाको प्रकार, प्रक्रिया, समय, जिम्मेवार अधिकारी र शुल्क देखाउने विवरण।'],
['प्राप्ति र प्रेषण','आएको पत्रको पहिचान र मिति दर्ता गर्ने। पठाएको पत्रको सन्दर्भ र प्रापक चलानीमा राख्ने।'],
['अभिलेख','कागजात सुरक्षित राख्नुका साथै आवश्यक बेला भेटिने गरी वर्गीकरण, नामकरण र पहुँचको व्यवस्था मिलाउनु।'],
['जवाफदेहिता','आफ्नो निर्णय र कामको कारण तथा नतिजाबारे सम्बन्धित निकाय वा नागरिकलाई जवाफ दिन सक्ने अवस्था।'],
['स्वार्थको द्वन्द्व','निर्णयमा आफ्नो व्यक्तिगत हित जोडिएमा प्रक्रिया र सम्बन्धित अधिकारीलाई जानकारी दिई नियमानुसार व्यवस्थापन गर्नु।']],example:'प्रतिलिपि चाहिने नागरिकलाई बडापत्रबाट शुल्क र समय देखाउनुहोस्। कार्यालयले प्राप्त गरेको निवेदनलाई सन्दर्भ नम्बर दिनुहोस्। काम पूरा भएपछि प्रेषणको अभिलेख राख्नुहोस्।',trap:'विशेषज्ञ पदका सरुवा/बढुवा नियमलाई सबै पदमा समान लागू हुने सामान्य नियम भनेर नसम्झनुहोस्।'},
{title:'A computer processes and stores information',source:'hardware',rows:[
['Input → processing → output','A keyboard supplies input, the CPU executes instructions, and a monitor presents output. Storage retains files for later use.'],
['RAM and drives','RAM supplies working space for active programs. SSDs and HDDs retain stored files when powered off. Save your document to storage.'],
['System board','The main board connects the processor, memory and other components. It does not replace their separate functions.'],
['Graphics','A GPU carries out many graphics operations in parallel. The CPU still runs general program instructions.']],example:'When you open a saved letter, its data is read from storage into memory. Editing changes the working document. Saving writes the updated file to storage.',trap:'RAM capacity and disk capacity describe different resources. Adding storage alone does not necessarily speed up a memory-limited task.'},
{title:'Files, folders and Windows commands',source:'win',rows:[
['copy','Creates a copy at the destination while retaining the source.'],
['move','Relocates a file. Confirm the destination before moving a working document.'],
['dir and cd','dir lists directory contents. cd changes the current directory.'],
['attrib','Displays or changes file attributes such as read-only.'],
['mkdir and ren','mkdir creates a directory. ren changes a name. A filename extension helps the system identify the file type.']],example:'In a temporary practice folder, create a text file, copy it, rename the copy and list both files. Keep practice separate from real records.',trap:'Deleting a shortcut does not delete its target. Formatting a drive is a different operation from organizing its folders.'},
{title:'Word formatting that survives edits',source:'word',rows:[
['Character vs paragraph','Bold, italic and underline affect characters. Left, right, center and justified alignment control paragraphs.'],
['Page layout','Choose paper size, margins and orientation before final print review.'],
['Lists and tables','Use the list and table tools to align structured information. Spaces alone are unreliable for columns.'],
['Find and Replace','Ctrl+H opens Replace in Word for Windows. Review the scope before applying Replace All.'],
['Output','Ctrl+S saves. Ctrl+P opens print settings. Inspect the full preview to catch clipped tables and unwanted blank pages.']],example:'Type a notice. Select its title and center it. Select the body and align left. Place four records in a table, then save and inspect print preview.',trap:'Ctrl+R aligns a paragraph right in Word. Shortcuts depend on the application and platform.'},
{title:'Calculate with cells, then check the result',source:'xl',rows:[
['SUM and AVERAGE','SUM adds numeric values. AVERAGE computes their arithmetic mean.'],
['COUNT vs COUNTA','COUNT counts numbers. COUNTA counts nonempty values, including text.'],
['COUNTIF vs SUMIF','COUNTIF returns how many cells meet a condition. SUMIF adds values associated with a condition.'],
['IF','A logical test selects one of two results. Text results belong in quotation marks.'],
['MAX and MIN','Find the largest and smallest numeric values. They do not return the entire row containing those values.']],example:'B2 contains 5000 and C2 contains 1800. =B2-C2 returns 3200. =IF(D2=0,"Paid","Pending") returns Pending when D2 is 3200.',trap:'A figure stored as text may behave differently from a numeric cell. Check data types before trusting a total.'},
{title:'One table, several ways to use it',source:'database',rows:[
['Field','One attribute of a record, represented by a column such as OwnerName.'],
['Record','One row holding values about an entry.'],
['Table','Stores the records and their fields.'],
['Query','Retrieves records according to the specified fields, joins and conditions.'],
['Form and report','A form provides an interactive entry interface. A report lays out results for viewing or printing.']],example:'Store payments in a table. Use a query to select records where Tax > Paid. Use a form to enter new payments and a report to print outstanding balances.',trap:'Different people can share a name. Do not assume a name identifies one record uniquely.'},
{title:'A short, readable presentation',source:'ppt',rows:[
['Slide structure','Use a title slide, a slide containing the main evidence and a slide explaining the next action.'],
['Editing shortcuts','Ctrl+M adds a slide. Ctrl+K inserts a hyperlink. Group selected shapes with Ctrl+G.'],
['Rehearsal','F5 starts a slide show from the beginning in PowerPoint for Windows. Test the actual presentation before delivery.'],
['Object placement','Keep headings, charts and labels consistent so the audience can follow changes between slides.']],example:'Present total tax and outstanding balances from your Excel exercise. Give each chart a title and visible units. Rehearse a one-minute explanation.',trap:'Duplicating a selected shape requires object selection. A shortcut can behave differently when focus is elsewhere.'},
{title:'HTML describes a document',source:'html',rows:[
['Structure','The head contains document metadata. The body contains the displayed page content.'],
['Heading and title','h1 is a top-level content heading. title sets the document title used by the browser.'],
['Table','tr defines a row. th represents a header cell, and td represents a data cell.'],
['Links and media','An anchor with href creates a link. img uses src for the image path and alt for an alternative description.'],
['Lists and forms','ol and ul contain li items. textarea accepts multiline input. Connect a label to its field.']],example:'Build a payment table with one header row and four data rows. Add a link with an https URL. Give the reference-number input an id and its label a matching for value.',trap:'Visual appearance alone does not establish correct structure. A bold paragraph is not automatically a heading.'},
{title:'Choose the right network diagnostic',source:'ipconfig',rows:[
['ipconfig','Shows the local Windows network configuration.'],
['ping','Uses ICMP echo requests and replies to check whether a destination responds.'],
['tracert','Reports intermediate hops along the path toward a destination.'],
['nslookup','Asks DNS for information about a name or record.']],example:'If a hostname fails, compare a DNS lookup with a test to an IP address. Record the actual error before reporting it to support.',trap:'A failed ping does not prove a server is off. Filtering and network policy may block ICMP replies.'},
{title:'Protect identity, information and availability',source:'sec',rows:[
['Authentication','Checking the identity claimed by a person or system.'],
['MFA','Uses distinct factor categories, such as a password and a possession-based factor. Two passwords are still the same factor category.'],
['Phishing','A deceptive message impersonates a trusted source to obtain information or induce an action.'],
['Ransomware','Malicious software uses loss of access as leverage to demand payment.'],
['Firewall','Applies rules to network traffic. It does not guarantee that all harmful content is blocked.']],example:'A message asks you to enter your password to avoid account closure. Inspect the sender and domain and use an established official channel to verify the request.',trap:'Authentication and authorization are separate concepts. A successfully signed-in user still needs permission to access a particular record.'},
{title:'Troubleshoot one change at a time',source:'hardware',rows:[
['Power','Check the power connection and equipment indicators. Internal repairs require appropriate training.'],
['Display','Check monitor power, input selection and the connecting cable.'],
['Printing and scanning','A printer makes hard copy. A scanner creates a digital representation of a physical document.'],
['Heat','Cooling components help remove heat. Blocked airflow can affect reliability.'],
['Evidence','Record the symptom, error message and what changed before the failure. Test a proposed correction before making another change.']],example:'A print job is missing. Check the selected printer, print queue and visible device error before reinstalling drivers.',trap:'Replacing components without isolating the fault can create another problem and conceal the original cause.'},
{title:'Policies, legislation and institutions',source:'psc',rows:[
['ICT Policy 2072','Study the policy separately from the Electronic Transactions Act. A policy year does not identify the latest amendment to an Act.'],
['Electronic Transactions Act 2063','Sections 4 and 5 concern legal recognition of electronic records and digital signatures respectively.'],
['Controller and authority','The Controller licenses certifying authorities. A licensed certifying authority issues certificates under the statutory process.'],
['Directives in the syllabus','ITERT directive 2075 and government website directive 2078 are listed separately. Read their responsibilities from the official texts.'],
['Institution names','The syllabus lists the ministry, IT department, NITC/GIDC and security monitoring centre. Its historic names do not establish the current organization chart.']],example:'For a question about the year printed in the syllabus, use its exact entry. For a question about a current institution, use a dated current official source.',trap:'Do not confuse Act section numbers with Rules rule numbers, or policy names with institution names.'}
]
