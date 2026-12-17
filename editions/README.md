# NullRecords Editions on Stellar testnet

The Star prototype uses OpenZeppelin NonFungibleToken. Build with stellar contract build in this folder. No key material belongs here.

- Testnet contract CC5IIDDX5NTYLW4UGQA3DWEW3HGG4M7VH4M5NGCH3ZC5SHYLTCPTS4Y5
- Testnet mint ed96d3213ade3368187489246ed41f7de5cbe63ebcb59822c59e94b07f37fd9f
- Serial 1 belongs to the test admin. The receipt is SHA-256 of testnet-only:NR-Star-1-simulated. No payment occurred.
- Only the admin can issue. Serial numbers 1 through 25 and 32-byte receipts are single use. Metadata lives under docs/store/editions/testnet and is mutable. Publish each record before issuing.
- This contract does not verify payment. Before sales, bind a buyer-controlled address to an order, reserve a serial, verify the OGC receipt and only then issue using the unique transaction hash. Reconcile failures before retrying. Never use a public hash alone to assign an owner.
- Testnet resets and ledger expiration can remove test data. This prototype has no mainnet deployment or commercial entitlements.
