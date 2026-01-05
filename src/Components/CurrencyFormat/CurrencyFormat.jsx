import numeral from "numeral";

function CurrencyFormat({ amount }) {
  return <span>${numeral(amount).format("0,0.00")}</span>;
}

export default CurrencyFormat;
