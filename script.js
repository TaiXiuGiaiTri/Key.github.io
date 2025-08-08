document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const amountInput = document.getElementById('amount');
    const countInput = document.getElementById('count');
    const resultDiv = document.getElementById('result');
    const amountTextSpan = document.getElementById('amount-text');

    // Hàm chuyển đổi số thành chuỗi có dấu chấm phân cách hàng nghìn
    function formatNumberWithDots(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    // Hàm chuyển đổi số thành chữ tiếng Việt
    function docSo(so) {
        if (so === null || so === undefined || so === "") {
            return "";
        }
        so = Math.abs(so);
        const chuSo = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
        const donVi = ["", "nghìn", "triệu", "tỷ"];
        let str = so.toString();
        let result = "";
        let i = 0;
        while (str.length > 0) {
            let group = str.slice(-3);
            str = str.slice(0, -3);
            let groupText = "";
            let a = parseInt(group.charAt(0));
            let b = parseInt(group.charAt(1));
            let c = parseInt(group.charAt(2));
            if (group.length === 3) {
                if (a > 0) groupText += chuSo[a] + " trăm ";
                if (b === 0 && c !== 0) groupText += "linh ";
            }
            if (b > 1) {
                groupText += chuSo[b] + " mươi ";
                if (c > 0) groupText += chuSo[c];
            } else if (b === 1) {
                groupText += "mười ";
                if (c > 0) groupText += (c === 5 ? "lăm" : chuSo[c]);
                if (c === 0) groupText += "";
            } else if (b === 0) {
                if (c > 0) groupText += chuSo[c];
            }
            if (group.length === 1 && c === 0 && b === 0 && a === 0) groupText = chuSo[0];
            if (groupText !== "") {
                result = groupText.trim() + " " + donVi[i] + " " + result;
            }
            i++;
        }
        if (so === 0) {
            return chuSo[0];
        }
        let finalResult = result.trim().replace(/\s+/g, ' ');
        return finalResult.charAt(0).toUpperCase() + finalResult.slice(1);
    }

    // Hàm sao chép vào clipboard
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Không có thông báo nào được hiển thị
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    }

    // Cập nhật text đọc số tiền
    amountInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value) {
            let number = parseFloat(value);
            if (!isNaN(number)) {
                amountInput.value = formatNumberWithDots(number);
                amountTextSpan.textContent = docSo(number);
            } else {
                amountTextSpan.textContent = "";
            }
        } else {
            amountTextSpan.textContent = "";
        }
    });

    // Hàm tạo chuỗi ngẫu nhiên
    function generateRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        const charactersLength = characters.length;
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }
    
    // Sự kiện khi bấm nút "Tạo Code"
    generateBtn.addEventListener('click', () => {
        const amount = parseInt(amountInput.value.replace(/\./g, ''), 10);
        const usageCount = parseInt(countInput.value, 10);

        if (isNaN(amount) || amount <= 0 || isNaN(usageCount) || usageCount <= 0) {
            alert('Vui lòng nhập số tiền và số lượt nhập hợp lệ!');
            return;
        }

        const codePrefix = 'HUNGDUBAI-';
        const randomString = generateRandomString(10);
        const gitCode = `${codePrefix}${randomString}`;
        
        // Lấy danh sách code hiện có từ localStorage
        const existingCodes = JSON.parse(localStorage.getItem('giftCodes')) || {};

        // Thêm code mới vào danh sách
        existingCodes[gitCode] = {
            value: amount,
            usesLeft: usageCount,
            usedBy: []
        };
        
        // Lưu lại danh sách code mới vào localStorage
        localStorage.setItem('giftCodes', JSON.stringify(existingCodes));

        // Hiển thị code trên giao diện
        resultDiv.innerHTML = '';
        const codeItem = document.createElement('div');
        codeItem.classList.add('code-item');
        codeItem.innerHTML = `
            <span>${gitCode}</span>
            <button class="copy-btn">Copy</button>
        `;
        resultDiv.appendChild(codeItem);
        
        // Thêm sự kiện copy cho nút mới
        codeItem.querySelector('.copy-btn').addEventListener('click', () => {
            copyToClipboard(gitCode);
        });
    });
    
    // Thiết lập giá trị mặc định khi trang web được tải
    const defaultAmount = 100000;
    amountInput.value = formatNumberWithDots(defaultAmount);
    countInput.value = 1;
    amountTextSpan.textContent = docSo(defaultAmount);
});