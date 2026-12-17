#![no_std]
use soroban_sdk::{contract, contractimpl, symbol_short, Address, BytesN, Env, String};
use stellar_tokens::non_fungible::{Base, NonFungibleToken};

#[contract]
pub struct Editions;

#[contractimpl(contracttrait)]
impl NonFungibleToken for Editions {
    type ContractType = Base;
}

#[contractimpl]
impl Editions {
    pub fn __constructor(e: Env, admin: Address, uri: String) {
        e.storage().instance().set(&symbol_short!("admin"), &admin);
        Base::set_metadata(
            &e,
            uri,
            String::from_str(&e, "The Star Test Editions"),
            String::from_str(&e, "NRSTAR"),
        );
    }

    // One immutable slot per serial. Admin must independently verify settlement.
    pub fn issue(e: Env, buyer: Address, serial: u32, receipt: BytesN<32>) {
        let state = e.storage().instance();
        let admin: Address = state.get(&symbol_short!("admin")).unwrap();
        admin.require_auth();
        assert!((1..=25).contains(&serial));
        assert!(!state.has(&receipt) && !state.has(&serial));
        Base::mint_with_id(&e, &buyer, serial);
        state.set(&receipt, &serial);
        state.set(&serial, &receipt);
    }
}
