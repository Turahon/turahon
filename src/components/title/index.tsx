import { observer } from 'mobx-react-lite';
import styles from './style.module.css';
import { TitleProps } from '../__generated__/types';

const Title = (props: TitleProps) => {
  const { title } = props;
  return <div className={styles.title}>{title}</div>;
};

export default observer(Title);