import styled from '@emotion/styled';

// 因body class="has-rwd"，padding-top:45px，會導致手機版登入頁跑版
export const NoneRwdWrapper = styled.div`
  @media (max-width: 992px) {
    margin-top: -45px;
  }
`;

export const LoginErrorDiv = styled.div`
  text-align: center;
  color: #f1556c;
  font-size: 13px;
  margin-top: 10px;
`;
