// ใส่ Address ของ Smart Contract ที่ Deploy แล้ว
const contractAddress = "0xBf2a875F4C94796BCEBE3B312901Ec2429EF3Bb7";

// ABI ของ Bank Contract
const contractABI = [
    "function deposit() public payable",
    "function withdraw(uint256 amount) public",
    "function checkBalance() public view returns (uint256)"
];

let provider;
let signer;
let bankContract;

// Connect MetaMask
async function connectWallet() {
    try {
        if (!window.ethereum) {
            alert("Please install MetaMask!");
            return;
        }

        provider = new ethers.BrowserProvider(window.ethereum);

        await provider.send("eth_requestAccounts", []);

        signer = await provider.getSigner();

        bankContract = new ethers.Contract(
            contractAddress,
            contractABI,
            signer
        );

        const account = await signer.getAddress();

        document.getElementById("account").innerText =
            "Wallet: " + account;

        document.getElementById("status").innerText =
            "Wallet Connected Successfully";

    } catch (error) {
        document.getElementById("status").innerText = error.message;
    }
}

// Deposit ETH
async function deposit() {
    try {
        if (!bankContract) return alert("Connect Wallet First");

        const amount = document.getElementById("depositAmount").value;

        if (!amount || Number(amount) <= 0) {
            return alert("Enter a valid amount");
        }

        const tx = await bankContract.deposit({
            value: ethers.parseEther(amount)
        });

        document.getElementById("status").innerText =
            "Depositing...";

        await tx.wait();

        document.getElementById("status").innerText =
            "Deposit Successful";

        await checkBalance();

    } catch (error) {
        document.getElementById("status").innerText = error.message;
    }
}

// Withdraw ETH
async function withdraw() {
    try {
        if (!bankContract) return alert("Connect Wallet First");

        const amount = document.getElementById("withdrawAmount").value;

        if (!amount || Number(amount) <= 0) {
            return alert("Enter a valid amount");
        }

        const tx = await bankContract.withdraw(
            ethers.parseEther(amount)
        );

        document.getElementById("status").innerText =
            "Withdrawing...";

        await tx.wait();

        document.getElementById("status").innerText =
            "Withdraw Successful";

        await checkBalance();

    } catch (error) {
        document.getElementById("status").innerText = error.message;
    }
}

// Check Balance
async function checkBalance() {
    try {
        if (!bankContract) return alert("Connect Wallet First");

        const balance = await bankContract.checkBalance();

        document.getElementById("balance").innerText =
            ethers.formatEther(balance) + " ETH";

    } catch (error) {
        document.getElementById("status").innerText = error.message;
    }
}

// Button Events
document.getElementById("connectButton").onclick = connectWallet;
document.getElementById("depositButton").onclick = deposit;
document.getElementById("withdrawButton").onclick = withdraw;
document.getElementById("balanceButton").onclick = checkBalance;
