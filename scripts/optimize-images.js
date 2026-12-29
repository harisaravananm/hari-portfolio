import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const CERT_MAPPING = {
  'fqci-iisc-photonic-quantum.jpg': {
    id: 'fqci-iisc-photonic-quantum',
    name: 'Photonic Quantum Computing: Basic Ideas and Applications',
    issuer: 'FQCI / DST-NQM T-Hub, IISc Bengaluru',
    date: 'Sep 2026',
    category: 'workshop'
  },
  'iitism-uav-communications.jpg': {
    id: 'iitism-uav-communications',
    name: 'AI-Enabled Next-Generation UAV Communications',
    issuer: 'IIT (ISM) Dhanbad & TiHAN IIT Hyderabad',
    date: 'Oct 2026',
    category: 'workshop'
  },
  'muj-cyber-physical-systems.jpg': {
    id: 'muj-cyber-physical-systems',
    name: 'Emerging Technologies in Cyber-Physical Systems: IoT, AI & Automation',
    issuer: 'Manipal University Jaipur (MUJ-TEC)',
    date: 'Aug 2026',
    category: 'workshop'
  },
  'CCNA-_Introduction_to_Networks__page-0001.jpg': {
    id: 'ccna-networks',
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    date: 'Dec 2025',
    category: 'certification'
  },
  'MICROSOFT AI HARI_page-0001.jpg': {
    id: 'microsoft-ai',
    name: 'Microsoft AI',
    issuer: 'Microsoft',
    date: 'Oct 2025',
    category: 'certification'
  },
  'Cryptography and Network Security_page-0001.jpg': {
    id: 'crypto-network-security',
    name: 'Cryptography and Network Security',
    issuer: 'NPTEL / IIT Kharagpur',
    date: 'Nov 2025',
    category: 'certification'
  },
  'MEITY CERTIFICATE_page-0001.jpg': {
    id: 'meity-cybersecurity',
    name: 'MeitY Certification',
    issuer: 'MeitY',
    date: 'Jan 2026',
    category: 'certification'
  },
  'csp.jpg': {
    id: 'csp-cloud',
    name: 'CSP Certification',
    issuer: 'CSP',
    date: 'Sep 2025',
    category: 'certification'
  },
  'Hari saravanan iitkgp workshop_page-0001.jpg': {
    id: 'iitkgp-workshop',
    name: 'Audio & Image Analysis Using Python',
    issuer: 'IIT Kharagpur',
    date: 'Mar 2026',
    category: 'workshop'
  },
  'IFET Drone Workshop Certificate_HARI_page-0001.jpg': {
    id: 'drone-workshop',
    name: 'Build & Fly Your Own Drone',
    issuer: 'Atal Incubation Centre - PEC',
    date: 'Oct 2025',
    category: 'workshop'
  },
  'hari internship.jpg': {
    id: 'vei-internship',
    name: 'Data Science and Analytics Internship',
    issuer: 'VEI Technologies',
    date: 'Feb 2025',
    category: 'workshop'
  },
  'ISTE MEMBERSHIP-20_page-0001.jpg': {
    id: 'iste-membership',
    name: 'ISTE Professional Membership',
    issuer: 'Indian Society for Technical Education (ISTE)',
    date: 'Dec 2024',
    category: 'membership',
    detail: 'Membership ID: TN120 4285'
  }
};

const CERTS_DIR = path.resolve('public/assets/certs');
const OUTPUT_JSON = path.resolve('src/data/certs-metadata.json');

// Helper to format bytes into readable string
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

async function run() {
  console.log('Starting certification image optimization...');
  
  if (!fs.existsSync(path.dirname(OUTPUT_JSON))) {
    fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true });
  }

  const results = [];

  for (const [filename, info] of Object.entries(CERT_MAPPING)) {
    const inputPath = path.join(CERTS_DIR, filename);
    if (!fs.existsSync(inputPath)) {
      console.warn(`Warning: File ${filename} not found at ${inputPath}`);
      continue;
    }

    const ext = path.extname(filename);
    const basename = path.basename(filename, ext);
    const webpFilename = `${basename}.webp`;
    const outputPathWebp = path.join(CERTS_DIR, webpFilename);

    try {
      // 1. Generate WebP if it doesn't exist or is older than original
      const inputStats = fs.statSync(inputPath);
      let outputStatsWebp;
      
      if (!fs.existsSync(outputPathWebp)) {
        console.log(`Generating WebP for ${filename}...`);
        await sharp(inputPath)
          .webp({ quality: 80 })
          .toFile(outputPathWebp);
        outputStatsWebp = fs.statSync(outputPathWebp);
      } else {
        outputStatsWebp = fs.statSync(outputPathWebp);
        // Regenerate if source image is newer
        if (inputStats.mtime > outputStatsWebp.mtime) {
          console.log(`Regenerating WebP for ${filename} (source updated)...`);
          await sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(outputPathWebp);
          outputStatsWebp = fs.statSync(outputPathWebp);
        }
      }

      // 2. Generate Blur-up Placeholder (low resolution base64 image)
      console.log(`Generating low-res placeholder for ${filename}...`);
      const placeholderBuffer = await sharp(inputPath)
        .resize(20) // Resize to 20px width for small payload
        .webp({ quality: 20 })
        .toBuffer();
      const placeholderBase64 = `data:image/webp;base64,${placeholderBuffer.toString('base64')}`;

      // 3. Collect statistics
      const jpgSize = formatBytes(inputStats.size);
      const webpSize = formatBytes(outputStatsWebp.size);

      results.push({
        ...info,
        imageJpg: `/assets/certs/${filename}`,
        imageWebp: `/assets/certs/${webpFilename}`,
        placeholder: placeholderBase64,
        jpgSize,
        webpSize
      });

      console.log(`Successfully processed: ${info.name} (JPG: ${jpgSize} -> WebP: ${webpSize})`);
    } catch (err) {
      console.error(`Error processing ${filename}:`, err);
    }
  }

  // Write the output metadata JSON
  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(results, null, 2), 'utf-8');
  console.log(`Successfully generated metadata at ${OUTPUT_JSON}`);
}

run().catch(err => {
  console.error('Failed to optimize images:', err);
  process.exit(1);
});
