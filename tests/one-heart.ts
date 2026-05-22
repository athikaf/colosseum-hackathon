import * as anchor from "@project-serum/anchor";
import { Program } from "@project-serum/anchor";
import { OneHeart } from "../target/types/one_heart";

describe("one-heart", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.Provider.env());

  const program = anchor.workspace.OneHeart as Program<OneHeart>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.rpc.initialize({});
    console.log("Your transaction signature", tx);
  });
});
