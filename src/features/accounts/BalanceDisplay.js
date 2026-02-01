import { useSelector, connect } from "react-redux";

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay({ balance }) {
  //new way of using hooks // check the old way as well
  //const balance = useSelector((store) => store.account.balance);

  return <div className="balance">{formatCurrency(balance)}</div>;
}

///the old way using redux technique
function mapStateToProps(state) {
  return {
    balance: state.account.balance,
  };
}

export default connect(mapStateToProps)(BalanceDisplay);
