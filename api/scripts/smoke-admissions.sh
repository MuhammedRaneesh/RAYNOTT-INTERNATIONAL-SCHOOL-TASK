#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${API_BASE_URL:-http://127.0.0.1:5000}"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

printf '\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR' > "$TMP_DIR/photo.png"
printf '\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01' > "$TMP_DIR/id.jpg"
printf '%%PDF-1.4\n1 0 obj<<>>endobj\n%%%%EOF\n' > "$TMP_DIR/birth.pdf"
printf '%%PDF-1.4\n1 0 obj<<>>endobj\n%%%%EOF\n' > "$TMP_DIR/address.pdf"

PAYLOAD='{"studentFullName":"Smoke Test Student","dateOfBirth":"2018-04-10","gender":"Male","nationality":"Indian","bloodGroup":"O+","applyingClass":"Grade 3","academicYear":"2027–28","fatherName":"Parent One","fatherOccupation":"Engineer","fatherMobile":"+91 98765 11111","motherName":"Parent Two","motherOccupation":"Doctor","motherMobile":"+91 98765 22222","primaryPhone":"+91 98765 11111","email":"smoke.test@example.com","houseName":"12 Park Lane","street":"Main Road","city":"Bengaluru","district":"Bengaluru Urban","state":"Karnataka","pinCode":"560103","declarationAccepted":true}'

echo "=== 1. Health ==="
curl -sS "$BASE_URL/api/health" && echo ""

echo "=== 2. Apply (4 required files) ==="
APPLY_RES="$(curl -sS -X POST "$BASE_URL/api/admissions/apply" \
  -F "data=$PAYLOAD" \
  -F "studentPhoto=@$TMP_DIR/photo.png;type=image/png" \
  -F "birthCertificate=@$TMP_DIR/birth.pdf;type=application/pdf" \
  -F "parentIdProof=@$TMP_DIR/id.jpg;type=image/jpeg" \
  -F "addressProof=@$TMP_DIR/address.pdf;type=application/pdf")"
echo "$APPLY_RES"

REF="$(node -e "const d = JSON.parse(process.argv[1]); console.log(d.data?.referenceNumber ?? '');" "$APPLY_RES")"
echo "Captured reference: $REF"

echo "=== 3. Apply missing required file ==="
curl -sS -X POST "$BASE_URL/api/admissions/apply" \
  -F "data=$PAYLOAD" \
  -F "studentPhoto=@$TMP_DIR/photo.png;type=image/png" \
  -F "birthCertificate=@$TMP_DIR/birth.pdf;type=application/pdf" \
  -F "parentIdProof=@$TMP_DIR/id.jpg;type=image/jpeg" && echo ""

echo "=== 4. Enquiry ==="
curl -sS -X POST "$BASE_URL/api/enquiries" \
  -H "Content-Type: application/json" \
  -d '{"parentName":"Smoke Parent","email":"smoke@example.com","mobile":"9876543210","studentName":"Smoke Child","interestedClass":"Grade 3","contactMethod":"Email","source":"admissions"}' && echo ""

VISIT_DATE="$(node -e "const d=new Date();d.setUTCDate(d.getUTCDate()+7);console.log(d.toISOString().slice(0,10));")"
echo "=== 5. Campus Visit ==="
curl -sS -X POST "$BASE_URL/api/campus-visits" \
  -H "Content-Type: application/json" \
  -d "{\"parentName\":\"Smoke Parent\",\"email\":\"smoke@example.com\",\"mobile\":\"9876543210\",\"visitDate\":\"$VISIT_DATE\",\"timeSlot\":\"9:30 AM – 10:30 AM\",\"visitors\":\"2\"}" && echo ""

echo "=== 6. Appointment ==="
curl -sS -X POST "$BASE_URL/api/appointments" \
  -H "Content-Type: application/json" \
  -d "{\"parentName\":\"Smoke Parent\",\"contactNumber\":\"9876543210\",\"email\":\"smoke@example.com\",\"purpose\":\"Academic Programmes Discussion\",\"preferredDate\":\"$VISIT_DATE\",\"preferredTime\":\"10:30\"}" && echo ""

echo "=== 7. Status (valid) ==="
curl -sS -X POST "$BASE_URL/api/admissions/status" \
  -H "Content-Type: application/json" \
  -d "{\"referenceNumber\":\"$REF\",\"contact\":\"SMOKE.TEST@EXAMPLE.COM\"}" && echo ""

echo "=== 8. Status (wrong contact) ==="
curl -sS -X POST "$BASE_URL/api/admissions/status" \
  -H "Content-Type: application/json" \
  -d "{\"referenceNumber\":\"$REF\",\"contact\":\"wrong@example.com\"}" && echo ""
